// A scroll/settle or ResizeObserver update may report the same slide repeatedly.
// Only a real image change is allowed to reset the lightbox zoom.
export function observeGalleryIndex(element,onChange,Observer=MutationObserver){
 let index=element.dataset.index;
 const observer=new Observer(()=>{
  const next=element.dataset.index;if(next===index)return;
  index=next;onChange(next);
 });
 observer.observe(element,{attributes:true,attributeFilter:['data-index']});
 return ()=>observer.disconnect();
}
export function relativePan(scroll,overflow){return overflow>0?Math.max(0,Math.min(1,scroll/overflow)):.5}
