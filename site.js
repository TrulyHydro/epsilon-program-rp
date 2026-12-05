// The Epsilon Program - shared scripts. Kifflom!
// Everything is stored in the visitor's own browser (localStorage). No real money, no servers.

// ---------- The Ranks of the Faithful ----------
// Thresholds I-V follow the donations asked of the faithful in The Truth:
// $500, then $5,000, then $10,000, then $25,000 (the robes) = $40,500 in all.
var EPS_RANKS = [
  { num: 'I',   title: 'Seeker',              min: 0,     lore: 'Has completed the Identity Evaluation and been found worthy. Every journey begins with Seeking the Truth.' },
  { num: 'II',  title: 'Accepted',            min: 500,   lore: 'Has made the first offering of $500 and Accepted the Truth.' },
  { num: 'III', title: 'Assumer',             min: 5500,  lore: 'Has given $5,000 more and Assumed the Truth. May now be asked to "acquire" vehicles for the Program.' },
  { num: 'IV',  title: 'Chaser',              min: 15500, lore: 'Has given $10,000 more and Chased the Truth across the land with the holy detector.' },
  { num: 'V',   title: 'Bearer of the Robes', min: 40500, lore: 'Has purchased the $25,000 Epsilon Robes and worn them for ten days without fail. The highest Rank a member may hold. Kraff is pleased.' }
];
var EPS_SPECIAL = {
  founder:    { num: '&#949;', title: 'The Founder',  lore: 'There is only one. We do not speak the name.' },
  unsaveable: { num: '&#8856;', title: 'Unsaveable',  lore: 'Cannot be saved. Red hair, or a bad IP address. The Program regrets nothing.' }
};

function epsRankFor(pledged) {
  var r = EPS_RANKS[0];
  for (var i = 0; i < EPS_RANKS.length; i++) if (pledged >= EPS_RANKS[i].min) r = EPS_RANKS[i];
  return r;
}
function epsNextRank(pledged) {
  for (var i = 0; i < EPS_RANKS.length; i++) if (pledged < EPS_RANKS[i].min) return EPS_RANKS[i];
  return null;
}
function epsMoney(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function epsEsc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function epsGet(key, fallback) {
  try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
function epsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

// ---------- Sidebar: Your Standing ----------
function epsDrawStanding() {
  var el = document.getElementById('standing');
  if (!el) return;
  var me = epsGet('eps_me', null);
  if (!me) {
    el.innerHTML = 'You are not yet on the Roster.<br><a href="evaluation.html">Begin here &raquo;</a>';
    return;
  }
  if (me.unsaveable) {
    el.innerHTML = '<b>' + epsEsc(me.name) + '</b><br><span class="red">UNSAVEABLE</span><br><span class="small">We are sorry.</span>';
    return;
  }
  var r = epsRankFor(me.pledged), nx = epsNextRank(me.pledged);
  var pct = nx ? Math.floor((me.pledged - r.min) / (nx.min - r.min) * 100) : 100;
  el.innerHTML = '<b>' + epsEsc(me.name) + '</b><br>' +
    '<span class="rankbadge">' + r.num + '</span> ' + r.title + '<br>' +
    '<div class="bar"><div style="width:' + pct + '%"></div></div>' +
    '<span class="small">' + (nx ? epsMoney(nx.min - me.pledged) + ' to ' + nx.title : 'Highest Rank attained') + '</span><br>' +
    '<a href="roster.html">My Roster entry &raquo;</a>';
}

document.addEventListener("DOMContentLoaded", function () {
epsDrawStanding();

// ---------- Hit counter (stored in your browser only) ----------
(function () {
  var el = document.getElementById('hits');
  if (!el) return;
  var n = 157084;
  try {
    n = parseInt(localStorage.getItem('eps_hits') || '157084', 10) + 1;
    localStorage.setItem('eps_hits', n);
  } catch (e) {}
  el.innerHTML = ('0000000' + n).slice(-7);
})();

// ---------- Did You Know? rotation ----------
(function () {
  var el = document.getElementById('dyk');
  if (!el) return;
  var facts = [
    'The world is 157 years old. It has always been 157 years old.',
    'Dinosaurs are a lie. Ask any Epsilonist.',
    'The Program first appeared online in late 2004.',
    'Barbers in Los Santos were once known to say "Epsilon smiles on you."',
    'Kraff is the Emperor of the 4th Paradigm.',
    'The faithful once walked five miles through the desert in robes and medal.',
    'The Epsilon Robes cost $25,000. Enlightenment is priceless.',
    'There are ten Epsilon Tracts hidden across San Andreas.',
    'Red-haired people are Unsaveable. We do not make the rules. Kraff does.',
    'Trees talk. Only some of us can hear them.',
    'Check the Roster. Know your Rank.',
    'Call 1-866-FUN-CULT. (Not a real number. Probably.)'
  ];
  var i = Math.floor(Math.random() * facts.length);
  el.innerHTML = facts[i];
  setInterval(function () {
    i = (i + 1) % facts.length;
    el.innerHTML = facts[i];
  }, 7000);
})();

}); // end DOMContentLoaded
