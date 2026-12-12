// Public demonstration of a draft, released versions and responses.
export function initial() {
  return {revision:0, versions:[], responses:[]};
}
export function publish(state,revision,title,questions){
  if(state.revision!==revision)throw Error("The editor is out of date. Load the current version first.");
  const prompts=questions.map(q=>q.trim()).filter(Boolean);
  if(!title.trim()||!prompts.length)throw Error("Enter a form name and at least one question.");
  const id=state.revision+1;
  const version={id,title:title.trim(),prompts};
  return {...state,revision:id,versions:[...state.versions,version]};
}
export function submit(state,id,answers) {
  const version=state.versions.find(v=>v.id===id);
  if(!version)throw Error("Choose a published version.");
  if(answers.length!==version.prompts.length||answers.some(a=>!a.trim()))throw Error("Answer each question.");
  return {...state,responses:[...state.responses,{version:id,values:answers.map(a=>a.trim())}]};
}
