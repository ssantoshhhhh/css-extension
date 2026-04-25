export class SelectorEngine {
  static generate(el: HTMLElement): string {
    if (el.id) {
      return `#${el.id}`;
    }

    if (el.className && typeof el.className === 'string') {
      const classes = el.className.split(' ').filter(c => c.trim() !== '');
      if (classes.length > 0) {
        const classSelector = `.${classes.join('.')}`;
        // Basic uniqueness check
        try {
          if (document.querySelectorAll(classSelector).length === 1) {
            return classSelector;
          }
        } catch(e) {}
      }
    }

    // Default structural fallback
    let path = [];
    let current: HTMLElement | null = el;
    while (current && current.tagName !== 'HTML') {
      let selector = current.tagName.toLowerCase();
      if (current.id) {
        selector += `#${current.id}`;
        path.unshift(selector);
        break;
      } else {
        let sibling = current;
        let nth = 1;
        while (sibling.previousElementSibling) {
          sibling = sibling.previousElementSibling as HTMLElement;
          nth++;
        }
        selector += `:nth-child(${nth})`;
      }
      path.unshift(selector);
      current = current.parentElement;
    }
    return path.join(' > ');
  }
}
