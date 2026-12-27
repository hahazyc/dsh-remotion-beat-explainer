/**
 * Remotion skill prompt template.
 *
 * DSH's stock skill picker inserts only `/skill-name `. The skill file itself cannot
 * add text to the composer. This small browser-half bundle watches the visible
 * main composer's InputState and, when the exact remotion-beat-explainer token is
 * the trailing thing in the draft, appends the three lines the user asked for.
 * The ordinary skill gesture stays first, so the Host still loads the skill.
 */
window.__ModuleLoader__.load({
  id: 'dsh-remotion-beat-explainer',
  factory() {
    const SKILL = 'remotion-beat-explainer';
    const TOKEN = '/' + SKILL;
    const TEMPLATE = '\n主题：\n主色调：\n风格：';

    return {
      inject: ['sessions', 'conversation'],
      apply(ctx) {
        /** @type {Map<string, {binding: object, input: any, stop: () => void}>} */
        const tracks = new Map();
        let disposed = false;
        let queued = false;

        const maybeTemplate = (input, binding, sessionId) => {
          if (disposed) return;
          if (ctx.sessions.binding(sessionId) !== binding) return;
          try {
            const state = input.state.getSnapshot();
            if (state.phase !== 'plain') return;
            const draft = state.draft;
            const at = draft.lastIndexOf(TOKEN);
            if (at < 0) return;
            if (at > 0 && !/\s/.test(draft[at - 1])) return;
            const tail = draft.slice(at + TOKEN.length);
            // Only the freshly-inserted / typed skill token (plus optional trailing
            // whitespace) qualifies. A mention in the middle of a sentence, or a
            // draft that already has template/other text, is never touched.
            if (tail.trim() !== '') return;
            const next = draft.slice(0, at + TOKEN.length) + TEMPLATE;
            if (next === draft) return;
            input.setDraft(next);
          } catch (error) {
            console.warn('[remotion-skill-prefill] could not update draft:', error);
          }
        };

        // Defer a microtask so we never mutate the draft re-entrantly from inside
        // its own state notification, while still settling before the next key event.
        const schedule = (input, binding, sessionId) => {
          if (disposed || queued) return;
          queued = true;
          queueMicrotask(() => {
            queued = false;
            maybeTemplate(input, binding, sessionId);
          });
        };

        const sync = () => {
          if (disposed) return;
          let list;
          try {
            list = ctx.sessions.list.getSnapshot();
          } catch (error) {
            console.warn('[remotion-skill-prefill] could not read sessions:', error);
            return;
          }
          const wanted = new Map();
          for (const row of Object.values(list.byId)) {
            const binding = ctx.sessions.binding(row.id);
            if (binding !== undefined) wanted.set(row.id, binding);
          }

          for (const [id, track] of [...tracks]) {
            if (wanted.get(id) !== track.binding) {
              track.stop();
              tracks.delete(id);
            }
          }

          for (const [id, binding] of wanted) {
            if (tracks.has(id)) continue;
            try {
              const input = ctx.conversation.input.for(binding.ctx);
              const stop = input.state.subscribe(() => schedule(input, binding, id));
              tracks.set(id, {binding, input, stop});
            } catch (error) {
              console.warn('[remotion-skill-prefill] could not watch composer:', error);
            }
          }
        };

        ctx.effect(() => {
          const stopList = ctx.sessions.list.subscribe(sync);
          sync();
          return () => {
            disposed = true;
            stopList();
            for (const track of tracks.values()) track.stop();
            tracks.clear();
          };
        }, 'remotion-skill-prefill: composer template');
      },
    };
  },
});
