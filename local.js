// Trial version without login: while config.js is empty, the app keeps everything on this device.
// This file imitates the few database functions that app.js uses.
window.localDb = () => {
  const KEY = 'lightstick-lokaal', ME = 'ik', CLUB = 'lokaal';
  const empty = () => ({ fans: [], chat: [], clubs: [{ id: CLUB, name: 'My club', code: '', created_by: ME }] });
  let data = empty(), notify = () => {};
  try { data = { ...data, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { console.error(e); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(data));
  const from = table => {
    let rows = () => data[table], action = null, one = false;
    const q = {
      select: () => q,
      order: (k, o) => { const p = rows; rows = () => [...p()].sort((a, b) => (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0) * (o?.ascending === false ? -1 : 1)); return q; },
      limit: n => { const p = rows; rows = () => p().slice(0, n); return q; },
      eq: (k, v) => { const p = rows; rows = () => p().filter(r => r[k] === v); return q; },
      maybeSingle: () => { one = true; return q; },
      insert: r => { action = () => data[table].push(table === 'fans' ? { club_id: CLUB, have: [], want: [], ...r } : { id: Date.now() + '-' + Math.random(), at: new Date().toISOString(), ...r }); return q; },
      update: r => { action = () => rows().forEach(x => Object.assign(x, r)); return q; },
      delete: () => { action = () => { const gone = rows(); data[table] = data[table].filter(x => !gone.includes(x)); }; return q; },
      then: (ok, no) => Promise.resolve().then(() => {
        if (action) { action(); save(); return { error: null }; }
        const found = JSON.parse(JSON.stringify(rows()));
        return { data: one ? found[0] || null : found, error: null };
      }).then(ok, no)
    };
    return q;
  };
  const channel = { on: () => channel, subscribe: () => channel };
  const session = { user: { id: ME } };
  return {
    from, channel: () => channel, removeChannel: () => {},
    rpc: async name => { if (name === 'delete_account') { data = empty(); localStorage.removeItem(KEY); } return { error: null }; },
    auth: {
      onAuthStateChange: f => { notify = f; f('INITIAL_SESSION', session); },
      signOut: async () => { notify('SIGNED_OUT', null); notify('SIGNED_IN', session); return { error: null }; }
    }
  };
};
