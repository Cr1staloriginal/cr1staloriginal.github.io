(() => {
 const root=document.getElementById('blog-posts'),search=document.getElementById('blog-search'),categories=document.getElementById('blog-categories'),count=document.getElementById('blog-count');if(!root)return;
 let posts=[],active='Все';
 const make=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
 const render=()=>{
  root.replaceChildren();const query=(search?.value||'').trim().toLocaleLowerCase('ru-RU');
  const visible=posts.filter(post=>(active==='Все'||post.category===active)&&(!query||[post.title,post.summary,post.category,...(post.tags||[])].join(' ').toLocaleLowerCase('ru-RU').includes(query)));
  if(count)count.textContent='Публикаций: '+visible.length+' из '+posts.length;
  visible.forEach(post=>{const article=make('article','blog-post');article.id=post.id;article.append(make('div','blog-post-meta',(post.category||'Заметка')+' · '+(post.date||'')),make('h2','',post.title),make('p','blog-post-summary',post.summary));const body=make('div','blog-post-body');(Array.isArray(post.body)?post.body:[]).forEach(p=>body.append(make('p','',p)));article.append(body);const tags=make('div','blog-post-tags');(post.tags||[]).forEach(tag=>tags.append(make('span','',tag)));article.append(tags);root.append(article);});
  if(!visible.length)root.append(make('p','blog-empty','Ничего не найдено. Измени запрос или категорию.'));
 };
 fetch('data/blog.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json();}).then(data=>{posts=Array.isArray(data)?data:[];const values=['Все',...new Set(posts.map(p=>p.category).filter(Boolean))];values.forEach(value=>{const button=make('button','blog-category',value);button.type='button';button.setAttribute('aria-pressed',String(value===active));button.addEventListener('click',()=>{active=value;[...categories.children].forEach(node=>node.setAttribute('aria-pressed',String(node.textContent===active)));render();});categories.append(button);});render();if(location.hash)document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({block:'start'});}).catch(()=>{root.replaceChildren(make('p','blog-empty','Не удалось загрузить публикации. Попробуй позже.'));if(count)count.textContent='Публикации временно недоступны.';});
 search?.addEventListener('input',render);
})();