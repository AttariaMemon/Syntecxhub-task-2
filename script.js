  (function(){
      const board = document.getElementById('faq');
      const triggers = board.querySelectorAll('.faq-trigger');
      const countEl = document.getElementById('count');
      countEl.textContent = triggers.length;

      const isAccordion = board.getAttribute('data-accordion') === 'true';

      function closeItem(trigger, content){
        trigger.setAttribute('aria-expanded','false');
        content.setAttribute('aria-hidden','true');
        // collapse smoothly by setting max-height to 0
        content.style.maxHeight = null;
        content.classList.remove('open');
      }

      function openItem(trigger, content){
        trigger.setAttribute('aria-expanded','true');
        content.setAttribute('aria-hidden','false');
        // set max-height to scrollHeight for transition
        const full = content.scrollHeight;
        content.style.maxHeight = full + 'px';
        // add class to toggle opacity
        content.classList.add('open');
      }

      triggers.forEach(trigger => {
        const content = trigger.nextElementSibling;

        // For accessibility: ensure content has an id and trigger is labelled by it
        if(!content.id){
          content.id = 'faq-content-' + Math.random().toString(36).slice(2,9);
        }
        trigger.setAttribute('aria-controls', content.id);

        // Click handler
        trigger.addEventListener('click', () => {
          const expanded = trigger.getAttribute('aria-expanded') === 'true';

          if(expanded){
            closeItem(trigger, content);
          } else {
            if(isAccordion){
              // close any other open items
              board.querySelectorAll('.faq-trigger[aria-expanded="true"]').forEach(other => {
                if(other === trigger) return;
                closeItem(other, other.nextElementSibling);
              });
            }
            openItem(trigger, content);
          }
        });

        // Optional: close when transition ends and fully collapsed to remove inline max-height
        content.addEventListener('transitionend', (e) => {
          if(e.propertyName === 'max-height'){
            if(trigger.getAttribute('aria-expanded') === 'true'){
              // keep max-height auto after opening to allow responsive wrapping
              content.style.maxHeight = 'none';
            }
          }
        });

        // When resizing the window, adjust open panels so they fit new layout
        window.addEventListener('resize', () => {
          if(trigger.getAttribute('aria-expanded') === 'true'){
            // temporarily set maxHeight to scrollHeight to accommodate new width
            content.style.maxHeight = content.scrollHeight + 'px';
            // ensure not stuck as 'none' from previous transition
            if(content.style.maxHeight === 'none') content.style.maxHeight = content.scrollHeight + 'px';
          }
        });

        // Initialize closed state explicitly
        closeItem(trigger, content);
      });

      // Optional: keyboard shortcut to open all (gently helpful for power users)
      document.addEventListener('keydown', (e) => {
        // Ctrl+Alt+A toggles expand-all when not in a form control
        if(e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a'){
          const anyClosed = Array.from(triggers).some(t => t.getAttribute('aria-expanded') !== 'true');
          triggers.forEach(t => {
            const c = t.nextElementSibling;
            if(anyClosed) openItem(t, c); else closeItem(t, c);
          });
        }
      });

    })();