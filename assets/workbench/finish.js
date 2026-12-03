'use strict';

let finishReview = null;

function previewableMaterials() {
  if(P.settings.caption_only)return [];
  return P.timeline.clips.filter(clip => ['title','sticker','pip','music','sfx'].includes(clip.track) &&
    clip.enabled !== false && !clip.orphaned && !P.timeline.tracks[clip.track]?.muted &&
    (clip.asset_id || ['title','flow'].includes(clip.kind)));
}

function previewTimelineMaterial(clip) {
  return openFinishReview({start:Math.max(0,clip.start-.5), material:{
    name:clip.name, duration:Math.min(30,Math.max(2,clip.duration+1)),
  }});
}

function openMaterialPreview() {
  const clips = previewableMaterials().sort((a,b) => a.start-b.start);
  openDialog('试看动画与音效', `<p>选一个素材，看看它放进口播视频里的效果。</p>
    <div class="finish-materials">${clips.map((clip,index) => `
      <button class="ghost" data-preview-material="${index}">${esc(clip.name)}
      <small>从 ${sec(clip.start)} 秒开始</small></button>`).join('')}</div>`);
  for (const button of document.querySelectorAll('[data-preview-material]')) {
    button.onclick = () => previewTimelineMaterial(clips[Number(button.dataset.previewMaterial)]);
  }
}

function finishPanel(review, html, view = 'finish') {
  if (homeMode || finishReview !== review || P?.id !== review.projectId || !$('#dialog').open) return false;
  const panel = $('#finish-panel');
  if (!panel) return false;
  panel.innerHTML = html;
  localStorage.setItem(openReviewKey(review.projectId),view);
  return true;
}

function finishURL(review, fileId, download = false) {
  return '/file/' + encodeURIComponent(review.projectId) + '/' + encodeURIComponent(fileId) + (download ? '?download=1' : '');
}

function finishError(review, error, retry = null) {
  if (!finishPanel(review, `
    <p class="finish-error" role="alert">${esc(error.message)}</p>
    <div class="action-row">
      <button class="key" id="finish-check-again">${retry ? '重试这一步' : '查看当前版本'}</button>
      <button class="ghost" id="finish-back">返回编辑</button>
    </div>`)) return;
  $('#finish-check-again').onclick = retry || (() => {
    review.startedSample=false;
    review.downloadWhenReady=false;
    return refreshFinishReview(review,false).catch(e => finishError(review,e));
  });
  $('#finish-back').onclick = closeDialog;
}

function finishPreparation(review, state) {
  if(['material','placement'].includes(state.state)){
    const clip=P.timeline.clips.find(item=>item.id===state.clip_id);
    if(!clip)return finishError(review,Error('画面安排已变化，请重新检查。'));
    const placement=state.state==='placement', main=clip.track==='main',audio=['sfx','music'].includes(clip.track);
    const choices=P.captions.map(c=>({text:c.text,time:mapCaptionTime(c.start)})).filter(c=>c.time!=null);
    const picker=placement&&!main?`<label>出现位置 <select id="finish-position"><option value="0">视频开头</option>${choices.map(c=>`<option value="${c.time}">${esc(c.text)}</option>`).join('')}</select></label>`:'';
    finishPanel(review,`<h3>${placement?'重新选择位置':audio?'待补声音':'待补画面'} · ${esc(clip.name)}</h3><p>${esc(state.message)} 预计 ${sec(clip.duration)} 秒。</p>${picker}
      <div class="action-row"><button class="key" id="finish-material">${placement?(main?'放到视频末尾':'使用这个位置'):(audio?'选择音频':'选择图片或视频')}</button><button class="ghost" id="finish-omit">这次略过</button></div>
      <input type="file" id="finish-file" accept="${audio?'.wav,.mp3,.m4a,.flac,.ogg':'.png,.jpg,.jpeg,.webp,.gif,.mp4,.mov,.webm'}" hidden>`);
    const file=$('#finish-file');
    $('#finish-material').onclick=()=>placement?resolveMaterial(null,true):file.click();
    async function resolveMaterial(upload,place=false){
      try{
        $('#finish-material').disabled=true;$('#finish-omit').disabled=true;
        const assetId=upload?await importLocalAsset(review.projectId,upload):null;
        if(!finishPanelActive(review)||!file.isConnected)return;
        const current=await api('/api/project?id='+review.projectId);
        if(!finishPanelActive(review)||!file.isConnected)return;
        P=current;
        const target=P.timeline.clips.find(item=>item.id===clip.id);
        if(target){
          snapshot();
          if(place){
            target.orphaned=false;
            if(main){target.before_page_id='';P.timeline.clips=P.timeline.clips.filter(item=>item.id!==clip.id).concat(target);}
            else{target.anchor='absolute';target.start=Number($('#finish-position').value);}
          }else if(assetId){
            target.asset_id=assetId;
            const tag=P.pages.find(pg=>pg.id===target.page_id)?.tags.find(t=>t.id===target.tag_id);
            if(tag)tag.asset_id=assetId;
          }else if(main)P.timeline.clips=P.timeline.clips.filter(item=>item.id!==clip.id);
          else target.enabled=false;
          mark();await save();render();
        }
        await refreshFinishReview(review);
      }catch(error){if(finishPanelActive(review))finishError(review,error)}
    }
    file.onchange=()=>{if(file.files.length)resolveMaterial(file.files[0])};
    $('#finish-omit').onclick=()=>resolveMaterial(null);
    return;
  }
  const labels = {
    source: source()?.video ? '重新选择原视频' : '导入录制视频',
    rough: (P.previous_rough || P.rough || P.edl.length>1) ? '更新剪辑预览' : '去整理视频', approve_rough:'用这版剪辑继续', align: '按这版视频继续',
    material: '补上缺少的素材', blocked: '查看时间线',
  };
  if (!finishPanel(review, `<h3>${({material:'还缺一个画面',blocked:'检查画面安排',rough:'准备剪辑预览',approve_rough:'听一遍剪后的效果',align:'准备视频',source:'先放入视频'})[state.state]}</h3><p>${esc(state.message)}</p>
    ${state.state==='approve_rough'&&P.rough?.media_id?`<video class="finish-video" controls src="${finishURL(review,P.rough.media_id)}"></video>`:''}
    <div class="action-row"><button class="key" id="finish-prepare">${labels[state.state]}</button></div>`)) return;
  $('#finish-prepare').onclick = async () => {
    try {
      if (state.state==='rough' && labels.rough==='更新剪辑预览') {
        return await submitFinishJob(review,'render_rough',{});
      }
      if (state.state==='approve_rough') return await startFirstPreview({entry:'approve',source_id:P.source_id,rough_id:P.rough.media_id});
      if (state.state === 'align') {
        $('#finish-prepare').disabled = true;
        await save();
        if (!finishPanel(review, '<p role="status">正在把字幕和素材对齐到这版视频…</p>')) return;
        const updated = await api('/api/v2/align', {id: P.id, version: P.version});
        if (P?.id !== review.projectId) return;
        P = updated;
        render();
        await refreshFinishReview(review);
        return;
      }
      closeDialog();
      if (state.state === 'source' || state.state === 'rough') {
        stage = 2;
        previewMode = 'auto';
        render();
        if (state.state === 'source') {
          if (source()?.video) relinkDialog();
          else await command('import-video');
        }

      } else if (state.state === 'blocked') {
        timelineExpanded=true;renderTimeline();
        $('#timeline')?.scrollIntoView({block:'nearest'});
      }
    } catch (error) { finishError(review,error); }
  };
}

function finishSampleForm(review, state, replace = false) {
  const firstRecording = P.timeline.clips.find(c => c.track === 'main' && c.source_id === P.source_id);
  const start = review.start ?? state.sample?.start ?? firstRecording?.start ?? 0;
  const hint = review.material ? '看看这段素材和口播、字幕放在一起的效果。' : replace ? '选一段更能代表成片的内容。' : state.has_previous_sample
    ? '已有样片对应的是旧版时间线，或样片文件已移走。请生成一段新的样片。'
    : '先看一小段，检查字幕、画面和声音。满意后再导出完整视频。';
  if (!finishPanel(review, `<h3>${review.material ? '试看 · '+esc(review.material.name) : '先看一小段'}</h3><p>${hint}</p>
    <details class="workflow-tools" id="finish-range-options" ${replace && !review.material ? 'open' : ''}><summary>挑选要预览的片段</summary>
    <div class="finish-range">
      <label>起点（秒）<input id="finish-start" type="number" min="0" max="${Math.max(0,state.duration-.1).toFixed(2)}" step=".1" value="${Number(start).toFixed(2)}"></label>
      <label>长度（秒）<input id="finish-duration" type="number" min="1" max="30" step=".1" value="${review.material?.duration ?? 10}"></label>
    </div></details>
    <div class="action-row"><button class="key" id="finish-generate">生成预览</button>
    ${replace ? '<button class="ghost" id="finish-return-review">返回试看</button>' : ''}</div>`)) return;
  $('#finish-generate').onclick = () => {
    const startInput = $('#finish-start');
    const durationInput = $('#finish-duration');
    const maxStart = Number(startInput.max);
    const start = Math.min(maxStart,Math.max(0,startInput.valueAsNumber || 0));
    const duration = Math.min(30,Math.max(1,durationInput.valueAsNumber || 10));
    review.start = start;
    submitFinishJob(review,'timeline_sample',{start,duration});
  };
  if (replace) $('#finish-return-review').onclick = () => finishSampleReview(review,state);
}

function finishFinal(review, final) {
  localStorage.removeItem('studio-review-'+review.projectId);
  const themeKey='studio-theme-offer/'+review.projectId+'/'+final.id;
  const themeUrl='/themes/?project='+encodeURIComponent(review.projectId)+'&media='+encodeURIComponent(final.id);
  if (!finishPanel(review, `<h3>成片已导出</h3>
      <video class="finish-video" controls playsinline preload="metadata" src="${finishURL(review,final.id)}" aria-label="完整成片"></video>
      <div class="action-row"><a class="key" href="${finishURL(review,final.id,true)}">下载完整成片</a>
      <button class="ghost" id="finish-review-again">回看预览</button>
      <button class="ghost" id="finish-edit">回工作台</button></div>
      <section id="theme-offer" ${localStorage.getItem(themeKey)?'hidden':''}><p>要把这次的画面风格存进「我的主题」吗？下次可以看截图选回。</p>
      <div class="action-row"><a class="key" id="save-theme" href="${themeUrl}">存为主题</a><button class="ghost" id="skip-theme">这次跳过</button></div></section>`))return;
  $('#skip-theme').onclick=()=>{localStorage.setItem(themeKey,'skipped');$('#theme-offer').hidden=true};
  $('#finish-edit').onclick=closeDialog;
  $('#finish-review-again').onclick=()=>{
    review.preferFinal=false;
    refreshFinishReview(review,false).catch(e=>finishError(review,e));
  };
  if (review.downloadWhenReady) {
    review.downloadWhenReady = false;
    $('#finish-panel a.key').click();
  }
}

function finishSampleReview(review, state) {
  const {sample, final, approved} = state;
  localStorage.removeItem('studio-review-'+review.projectId);
  const range = sample.start != null && sample.duration != null
    ? `<p class="hint">预览 ${sec(sample.start)}–${sec(Math.min(state.duration,sample.start+sample.duration))} 秒 · 完整视频 ${sec(state.duration)} 秒</p>` : '';
  const confirmLabel = '导出完整 MP4';
  if (!finishPanel(review, `<h3>试看预览并确认</h3>
    <p>播放时可以暂停改字。满意后点「导出完整 MP4」。</p>${range}
    <video class="finish-video" controls playsinline preload="metadata" src="${finishURL(review,sample.id)}" aria-label="当前时间线样片"></video>
    <div class="action-row" id="caption-review-actions">
      ${state.caption_spans.length?`<button class="ghost" id="caption-desk-open">${Object.keys(state.caption_review.issues).length?'有 '+Object.keys(state.caption_review.issues).length+' 处建议听一下':'校对字幕'}</button>`:''}
      <button class="ghost" id="proof-play" hidden>连看改过的几句</button></div>
    <div id="preview-edit-tools"><div id="preview-line" class="preview-line"></div><div class="action-row">
      <button class="ghost" id="preview-caption">改这句字幕</button>
      ${P.settings.caption_only?'':'<button class="ghost" id="preview-visual">调整这里的画面</button>'}</div></div>
    <div id="preview-edit-form" class="cue-fields" hidden></div>
    <div class="finish-choices" aria-label="出片方式">
      <div><button class="key" id="finish-confirm">${confirmLabel}</button><p>直接得到可发布的 MP4。</p></div>
      <button class="ghost" id="finish-edit">回工作台</button></div>
    <details class="workflow-tools"><summary>用剪辑软件继续</summary><div class="finish-choices">
      <div><button class="ghost" data-finish-delivery="editor_package">下载剪辑素材包</button><p>画面、字幕、动效和声音分开，适合在常用剪辑软件里继续做。</p></div>
      <div><button class="ghost" data-finish-delivery="chatcut_package">用 ChatCut 继续剪</button><p>准备素材，交给已连接 ChatCut 的 AI 助手组装。</p></div>
      <div><button class="ghost" data-finish-delivery="jianying_reviewed_export">生成剪映草稿</button><p>用剪映专业版打开，在时间线上继续编辑。打开方式随版本而异。</p></div>
    </div></details>
    <div class="action-row">
      <button class="ghost" id="finish-another">换一段预览</button>
      ${final && approved ? `<a class="ghost" href="${finishURL(review,final.id,true)}">下载已导出的成片</a>` : ''}
    </div>`)) return;
  $('#finish-confirm').onclick = () => {
    review.downloadWhenReady = true;
    return submitFinishJob(review,'confirm_timeline_final',{sample_id:sample.id,hash:state.hash});
  };
  for (const button of document.querySelectorAll('[data-finish-delivery]')) {
    button.onclick = () => submitFinishJob(review,button.dataset.finishDelivery,{sample_id:sample.id,hash:state.hash});
  }
  $('#finish-another').onclick = () => {
    review.material = null;
    finishSampleForm(review,state,true);
  };
  $('#finish-edit').onclick = closeDialog;
  if($('#caption-desk-open'))$('#caption-desk-open').onclick=()=>openCaptionDesk(review,state);
  bindPreviewEdits(review,state);
  bindCorrectionPlayback(review,state,$('#finish-panel video'));
}

const finishDeliveries = {
  editor_package: {busy:'正在整理剪辑素材', title:'剪辑素材包已备好',
    help:'解压后先打开「打开素材包.md」。字幕、动效和声音分开放，可按时间表摆放。'},
  chatcut_package: {busy:'正在准备 ChatCut 素材', title:'素材已备好，可以交给 ChatCut',
    help:'先打开 ChatCut 桌面版并连接 AI 助手。创建待办后，助手会按预览对应的时间线组装工程。'},
  jianying_reviewed_export: {busy:'正在生成剪映草稿', title:'剪映草稿已生成',
    help:'下载并解压。按包内「打开草稿.md」放入剪映的草稿位置，重新打开剪映即可查看。'},
};

function finishDelivery(review, job) {
  const option = finishDeliveries[job.action];
  const result = job.result;
  const handoff = job.action === 'chatcut_package' ?
    `<div class="action-row"><label>由谁接着做 <select id="finish-agent">${hostOptions(true)}</select></label><button class="key" id="finish-handoff">存为剪辑待办</button></div>` : '';
  if (!finishPanel(review, `<h3>${option.title}</h3><p>${option.help}</p>${handoff}
    <div class="action-row"><a class="key" href="${finishURL(review,result.id,true)}">下载${job.action==='jianying_reviewed_export'?'草稿':'素材包'}</a>
    <button class="ghost" id="finish-return">返回试看</button></div>`)) return;
  $('#finish-return').onclick = () => refreshFinishReview(review).catch(e => finishError(review,e));
  const handoffButton = $('#finish-handoff');
  if (!handoffButton) return;
  handoffButton.onclick = async () => {
    const agent = $('#finish-agent').value;
    handoffButton.disabled = true;
    try {
      const task = await api('/api/agents/create', {
        project_id:review.projectId, agent, instruction:result.instruction,
        request_id:'chatcut-'+result.id+'-'+agent,
      });
      if (finishPanelActive(review)) await openAgentTask(task.id);
    } catch (error) { toast(error.message,true); }
    finally { handoffButton.disabled = false; }
  };
}

async function watchFinishJob(review, job) {
  const dialogTitle = finishDeliveries[job.action]?.busy || projectJobTitle(job);
  if (!finishPanel(review, `<h3>${dialogTitle}</h3><progress id="finish-progress" max="1" value="0"></progress>
      <p id="finish-progress-text" role="status"></p><p class="hint">关闭窗口后任务会继续，可随时重新打开查看。</p>`)) return;
  for (;;) {
    if (!finishPanelActive(review)) return;
    $('#finish-progress').value = job.progress;
    $('#finish-progress-text').textContent = job.message;
    if (job.status === 'done') {
      if (finishDeliveries[job.action]) { finishDelivery(review,job); return; }
      if (finalActions.includes(job.action)) review.preferFinal=true;
      if (['render_rough','approve_rough','caption_proof'].includes(job.action)) {
        const updated=await api('/api/project?id='+review.projectId);
        if(!finishPanelActive(review))return;
        P=updated;render();
      }
      await refreshFinishReview(review, false);
      return;
    }
    if (job.status === 'error' || job.status === 'interrupted') {
      return refreshFinishReview(review,false,job);
    }
    await new Promise(resolve => setTimeout(resolve,650));
    if (!finishPanelActive(review)) return;
    const jobs = await api('/api/jobs?id='+review.projectId);
    job = jobs.find(item => item.id === job.id);
    if (!job) throw Error('找不到任务记录，请重新检查样片。');
  }
}

function finishPanelActive(review) {
  return !homeMode && finishReview === review && P?.id === review.projectId && $('#dialog').open && !!$('#finish-panel');
}

async function refreshFinishReview(review, inspectJobs = true, failedJob = null) {
  const request = savedFinishRequest(review.projectId);
  if (inspectJobs) {
    const jobs = await api('/api/jobs?id='+review.projectId);
    if(!finishPanelActive(review))return;
    const active = activeProjectJob(jobs);
    if (active) return watchFinishJob(review, active);
    failedJob = jobs.find(job => job.id === request.id && ['error','interrupted'].includes(job.status));
  }
  const state = await api('/api/v2/finish?id='+review.projectId);
  if(!finishPanelActive(review))return;
  if (state.final && state.approved && review.preferFinal && !review.material && !review.selectRange && !review.captions) {
    return finishFinal(review,state.final);
  }
  if (failedJob) {
    const sameSource = request.id===failedJob.id && request.sourceId===P.source_id && state.state==='ready';
    const args = request.args;
    const canRetry = sameSource && args && (
      failedJob.action==='timeline_sample' ||
      (args.hash===state.hash && (failedJob.action==='caption_proof' ||
        (failedJob.action==='confirm_timeline_final' && args.sample_id===state.sample?.id))));
    const retry = canRetry ? () => submitFinishJob(review,failedJob.action,args) : null;
    return finishError(review,Error(failedJob.error||failedJob.message),retry);
  }
  if(state.state==='rough'&&review.rebuild){
    review.rebuild=false;
    return submitFinishJob(review,'render_rough',{});
  }
  if (state.state==='align' && !review.aligned) {
    review.aligned=true;
    const updated=await api('/api/v2/align',{id:P.id,version:P.version});
    if(!finishPanelActive(review))return;
    P=updated;render();
    return refreshFinishReview(review,false);
  }
  if (state.state !== 'ready') return finishPreparation(review,state);
  if (state.caption_spans.length && (review.captions || (!state.sample && state.caption_review.pending.length))) {
    const position = reviewPosition(P,'captions');
    const resumeCaption = !review.restored || position?.layout===state.caption_review.layout;
    review.captions=false;
    if (resumeCaption || state.caption_review.pending.length) return openCaptionDesk(review,state);
  }
  if (review.selectRange || !state.sample) {
    review.selectRange=false;
    if(review.startedSample)return finishSampleForm(review,state,!!state.sample);
    review.startedSample=true;
    const main=P.timeline.clips.find(c=>c.track==='main'&&c.source_id===P.source_id);
    const start=Math.min(Math.max(0,state.duration-.1),review.start??main?.start??0);
    return submitFinishJob(review,'timeline_sample',{start,duration:review.material?.duration??10});
  }
  finishSampleReview(review,state);
}

async function submitFinishJob(review, action, args) {
  if (!finishPanel(review, '<p role="status">正在提交任务…</p>')) return;
  try {
    await save();
    if (!finishPanelActive(review)) return;
    const sourceId = P.source_id;
    const job = await api('/api/action',{project_id:review.projectId,action,args});
    if(finishActions.includes(action)){
      localStorage.setItem('studio-review-'+review.projectId,JSON.stringify({id:job.id,sourceId,args}));
    }
    await watchFinishJob(review,job);
  } catch (error) { finishError(review,error); }
}

async function openFinishReview({start,material,replay=false,captions=false,restored=false} = {}) {
  const review = {projectId:P.id,start,material,replay,captions,restored,preferFinal:start==null && !material,
    selectRange:start!=null,rebuild:stage===3&&((!P.rough&&!!P.previous_rough)||(!!P.rough&&P.rough_current===false))};
  finishReview = review;
  openDialog('看成片效果','<div id="finish-panel" class="finish-panel"><p role="status">正在检查视频…</p></div>');
  localStorage.setItem(openReviewKey(review.projectId),captions?'captions':'finish');
  try {
    await save();
    if (finishPanelActive(review)) await refreshFinishReview(review);
  } catch (error) { finishError(review,error); }
}
