import { analyticsAllowed, track } from '../../../src/analytics';
import type { AnalyticsEvent, EventParams } from '../../../src/analytics-schema';

export function initCalculatorAnalytics(form: HTMLFormElement, heading: HTMLElement) {
  const seen = new Set<string>();
  const once = (name: AnalyticsEvent, params: EventParams = {}, key: string = name) => {
    if (!seen.has(key) && track(name, params)) seen.add(key);
  };
  const view = () => once('calculator_view');
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting || entry.intersectionRatio < .5 || document.hidden || !analyticsAllowed()) return;
    view();
    if (seen.has('calculator_view')) observer.disconnect();
  }, { threshold: .5 });
  const sync = () => {
    observer.disconnect();
    if (analyticsAllowed()) {
      if (!seen.has('calculator_view') && !document.hidden) observer.observe(heading);
    } else {
      seen.clear();
    }
  };
  addEventListener('vizitor:consent-change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();

  form.addEventListener('input', event => {
    if (!event.isTrusted || !analyticsAllowed() || !(event.target instanceof HTMLInputElement)) return;
    view();
    once('calculator_start');
  });
  form.addEventListener('change', event => {
    const changed = event.target;
    if (!event.isTrusted || !analyticsAllowed() || !seen.has('calculator_start') || !(changed instanceof HTMLInputElement)) return;
    const slider = changed.type === 'range';
    const input = slider ? changed.previousElementSibling : changed;
    if (!(input instanceof HTMLInputElement)) return;
    const field = input.name.replace(/[A-Z]/g, letter => '_' + letter.toLowerCase());
    const method = slider ? 'slider' : 'number';
    if (!input.validity.valid) {
      once('calculator_input_invalid', { calculator_field: field }, 'invalid:' + field);
      return;
    }
    once('calculator_field_change', { calculator_field: field, calculator_input_method: method }, field + ':' + method);
    if (form.matches(':valid')) once('calculator_result');
  });

  document.querySelectorAll<HTMLAnchorElement>('.blog-article-cta-actions a, .blog-service-card a, .blog-document .post-prose a')
    .forEach(link => {
      if (link.origin !== location.origin) return;
      const event = link.pathname === '/kapcsolat/' ? 'calculator_contact_click'
        : link.pathname === '/webanalitika-meres/' ? 'calculator_service_click' : null;
      if (event) link.addEventListener('click', click => {
        if (click.isTrusted && analyticsAllowed() && seen.has('calculator_start')) once(event);
      });
    });
}
