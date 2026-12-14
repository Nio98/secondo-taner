// Gli elementi compaiono uno alla volta man mano che ci arrivi scorrendo
// (senza JavaScript o con "riduci movimento" restano visibili)
export function comparsa(selettore: string) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const occhio = new IntersectionObserver((voci) => {
    voci.filter((v) => v.isIntersecting).forEach((v, i) => {
      const el = v.target as HTMLElement;
      el.style.transitionDelay = `${i * 0.12}s`;
      el.classList.add('visto');
      occhio.unobserve(el);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  document.querySelectorAll<HTMLElement>(selettore).forEach((el) => {
    el.classList.add('attesa');
    occhio.observe(el);
  });
}
