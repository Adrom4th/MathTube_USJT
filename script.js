// Conteúdo estático: mantenha os identificadores dos módulos e das situações alinhados.
const $ = (id) => document.getElementById(id);
const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');
let mode = 'topics';
let activeLab;

function sourceLink(reference) {
  const source = courseSources.find((item) => item.id === reference.id);
  const href = `Complementares/${encodeURIComponent(source.file)}#page=${reference.page}`;
  return `<a href="${href}" target="_blank" rel="noopener">${source.title} — p. ${reference.pages} (PDF)</a>`;
}

function renderCourseContext() {
  $('foundations').innerHTML = `
    <details class="panel foundations-panel">
      <summary id="foundationsTitle">Critério de organização do MathTube</summary>
      <p>Os módulos 1 a 7 seguem os materiais de aula anexados. O módulo 8 foi desenvolvido como aprofundamento complementar, com referências universitárias externas autorizadas para completar o escopo.</p>
      <ol class="model-steps">
        <li><strong>Conteúdo das aulas</strong><p>Conjuntos, relações e funções; lógica matemática; álgebra booleana; análise combinatória; probabilidade; matrizes, determinantes e sistemas lineares; teoria dos grafos.</p></li>
        <li><strong>Aprofundamento complementar</strong><p>Indução matemática e recorrência foi desenvolvido com referências universitárias externas autorizadas e está identificado separadamente.</p></li>
        <li><strong>Aplicações no YouTube</strong><p>São modelos didáticos criados para o projeto. Não descrevem nem afirmam reproduzir algoritmos internos ou dados reais do YouTube.</p></li>
      </ol>
    </details>
  `;
  $('courseSources').innerHTML = `
    <span class="eyebrow">BASE DE ESTUDO</span>
    <h2 id="sourcesTitle">Materiais de aula utilizados nesta revisão</h2>
    <p>O conteúdo disponível foi conferido nos seguintes arquivos anexados:</p>
    <ul class="source-list">
      <li><strong>Conjuntos, Relações e Funções</strong><p>PDF da aula de 25/08: conjuntos, pertinência, inclusão, operações, relações, funções e modelagem de destinatários.</p></li>
      <li><strong>Lógica Matemática</strong><p>PDF da aula de 29/09: proposições, operadores, tabelas-verdade, equivalências e política de autorização de deploy.</p></li>
      <li><strong>Álgebra Booleana</strong><p>PDF da aula de 27/10: variáveis binárias, expressões booleanas, portas lógicas, circuitos digitais e tabela-verdade.</p></li>
      <li><strong>Princípio Fundamental da Contagem</strong><p>PDF da unidade de Análise Combinatória: princípios aditivo e multiplicativo.</p></li>
      <li><strong>Contagem II</strong><p>PDF com fatorial, permutação simples e com repetição, arranjo e combinação.</p></li>
      <li><strong>Probabilidade</strong><p>PDF com experimento aleatório, espaço amostral, eventos, operações entre eventos, probabilidade clássica e frequência relativa.</p></li>
      <li><strong>Matrizes e Determinantes / Álgebra Linear para Computação</strong><p>Apresentações com tipos e operações de matrizes, transposta, inversa, determinantes, Regra de Sarrus, cofatores, Laplace e sistemas lineares.</p></li>
      <li><strong>Grafos: representação, conceitos básicos e aplicações na Computação</strong><p>Apresentação com vértices, arestas, tipos, representações, grau, caminhos, ciclos, subgrafos, isomorfismo e aplicações.</p></li>
      <li><strong>Introdução à Estatística</strong><p>PDF adicional com tabelas de frequência, frequências absoluta, relativa e acumulada, medidas e gráficos estatísticos. Não foi transformado em um nono módulo porque o escopo solicitado mantém oito tópicos.</p></li>
    </ul>
    <p class="source-note">Os arquivos originais não estão embutidos nesta pasta do site; a lista registra a base usada na elaboração do conteúdo.</p>
  `;
}
function searchableText(module) {
  return normalize(
    [
      module.name,
      module.short,
      module.situation,
      module.situationDesc,
      module.keywords,
      module.definition,
      ...module.sections.flatMap((section) => [
        section.title,
        section.text,
        ...(section.items || []),
      ]),
    ].join(' '),
  );
}
function view(name) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  $(name + 'View').classList.add('active');
  document
    .querySelectorAll('.navbtn')
    .forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  $('nav').classList.remove('open');
  $('mobile').setAttribute('aria-expanded', 'false');
  const target = $(name + 'View');
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
}
function card(item, isSituation = false) {
  const m = isSituation ? modules[item.module - 1] : item;
  return /* HTML */ `<article class="card" tabindex="0" role="button" data-id="${m.id}">
    <div class="cardtop">
      <span class="icon">${isSituation ? item.icon : m.icon}</span
      ><span class="num">${isSituation ? 'SITUAÇÃO' : String(m.id).padStart(2, '0')}</span>
    </div>
    <h3>${isSituation ? item.name : m.name}</h3>
    <p>${isSituation ? item.desc : m.short}</p>
    <span class="scope-badge">${m.available === false ? 'Aguardando material de aula' : m.scope}</span>
    <div class="cardbottom">
      <span>${isSituation ? 'VER CONCEITOS RELACIONADOS' : 'EXPLORAR MÓDULO'}</span><span>↗</span>
    </div>
  </article>`;
}
function render() {
  const q = normalize($('search').value.trim());
  let list =
    mode === 'topics'
      ? modules.filter((m) => searchableText(m).includes(q))
      : situations.filter((s) =>
          searchableText(modules.find((m) => m.id === s.module)).includes(q),
        );
  $('grid').innerHTML = list.map((x) => card(x, mode === 'situations')).join('');
  $('count').textContent =
    `${list.length} ${list.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}`;
  $('empty').classList.toggle('hidden', list.length > 0);
  $('grid').classList.toggle('hidden', !list.length);
  $('clear').style.display = q ? 'block' : 'none';
  document.querySelectorAll('.card').forEach((c) => {
    const open = () => openModule(+c.dataset.id);
    c.addEventListener('click', open);
    c.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}
function input(id, label, val, limits) {
  const bounds = limits ? ` min="${limits.min}" max="${limits.max}"` : '';
  return `<label for="${id}">${label}</label><input id="${id}" type="number" step="any" value="${val}"${bounds}>`;
}
function select(id, label, opts) {
  return `<label for="${id}">${label}</label><select id="${id}">${opts.map((o) => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
}
function binarySelect(id, label, enabled) {
  const options = [
    ['1', 'Sim / verdadeiro (1)'],
    ['0', 'Não / falso (0)'],
  ];
  return select(id, label, enabled ? options : [...options].reverse());
}

function renderSections(module) {
  return module.sections
    .map(
      (section, index) => `
    <details class="lesson-topic" open>
      <summary>${section.title}</summary>
      <p>${section.text}</p>
      ${section.items ? `<ul>${section.items.map((item) => `<li>${item}</li>`).join('')}</ul>` : ''}
      ${module.id === 1 && index === 1 ? `<svg viewBox="0 0 320 150" style="width:100%;max-width:420px;color:inherit" role="img" aria-label="Segunda-feira: A e B; ambos os dias: C e D; terça-feira: E e F"><circle cx="120" cy="82" r="58" fill="#ef4444" fill-opacity=".24" stroke="#ef4444"/><circle cx="200" cy="82" r="58" fill="#64748b" fill-opacity=".35" stroke="#94a3b8"/><g fill="currentColor" text-anchor="middle" font-size="12"><text x="95" y="15">Segunda (A)</text><text x="225" y="15">Terça (B)</text><text x="95" y="73">A</text><text x="95" y="98">B</text><text x="160" y="73">C</text><text x="160" y="98">D</text><text x="225" y="73">E</text><text x="225" y="98">F</text></g></svg><p>4 + 4 − 2 = 6 vídeos distintos.</p>` : ''}
    </details>
  `,
    )
    .join('');
}

function mountLab(module, type = module.test) {
  activeLab = { test: type };
  $('fields').innerHTML = fields(activeLab);
  $('result').textContent = '';
  $('result').className = 'result';
  $('labDetails').innerHTML = '';
  bindBounds();
  // Evita que um resultado antigo pareça corresponder a entradas recém-alteradas.
  document.querySelectorAll('#fields input, #fields select').forEach((field) => {
    field.addEventListener('input', () => {
      $('result').className = 'result';
      $('labDetails').innerHTML = '';
    });
  });
}

function bindBounds() {
  // Além de min/max, limita imediatamente os indicadores de 0 a 1 na digitação e colagem.
  document.querySelectorAll('#fields input[min][max]').forEach((field) => {
    field.addEventListener('input', () => {
      if (field.value === '' || !Number.isFinite(field.valueAsNumber)) return;
      const bounded = Math.min(Number(field.max), Math.max(Number(field.min), field.valueAsNumber));
      if (field.valueAsNumber !== bounded) field.value = String(bounded);
    });
  });
}
function openModule(id) {
  const m = modules.find((x) => x.id === id);
  view('detail');
  if (m.available === false) {
    $('detail').innerHTML = `
      <article class="panel">
        <span class="kicker">MÓDULO ${String(m.id).padStart(2, '0')} / ${String(modules.length).padStart(2, '0')} · MATERIAL PENDENTE</span>
        <h1>${m.name}</h1>
        <p>${m.definition}</p>
        <p><strong>O que falta:</strong> envie o PDF, slides, anotações ou exercícios desta unidade. Assim o conteúdo, as fórmulas e os exemplos poderão ser incluídos sem recorrer a fontes externas.</p>
        <button class="secondary" id="pendingBack">Voltar à biblioteca</button>
      </article>`;
    $('pendingBack').onclick = () => view('home');
    return;
  }
  $('detail').innerHTML = `
    <div class="detailhero">
      <div>
        <span class="kicker">MÓDULO ${String(m.id).padStart(2, '0')} / ${String(modules.length).padStart(2, '0')} · ${m.scope}</span>
        <h1>${m.name}</h1>
        <p>${m.short}. Estude os conceitos, acompanhe a resolução e confira a aplicação didática apresentada.</p>
      </div>
      <div class="bigicon">${m.icon}</div>
    </div>
    <div class="detailgrid">
      <div class="maincol">
        <article class="panel"><h2>01 / Contexto no YouTube</h2><p>${m.application}</p><p>${m.caution}</p></article>
        <article class="panel"><h2>02 / Conceitos e exemplos resolvidos</h2>${renderSections(m)}<div id="visuals">${visuals(m.id)}</div></article>
        <article class="panel"><h2>03 / Aplicação em TI</h2><p>${m.problem}</p></article>
        <article class="panel source-panel">
          <h2>04 / Relação com o material de aula</h2>
          ${m.scope === 'Aprofundamento complementar'
            ? `<p>Este módulo é complementar e utiliza referências acadêmicas externas, conforme autorização do projeto:</p><ul class="source-list"><li><a href="https://mat.ufcg.edu.br/profmat/wp-content/uploads/sites/5/2021/03/Jose-Railton-da-Silva-Dantas-PROFMAT-UFCG-1.pdf" target="_blank" rel="noopener">UFCG — Indução e Recorrência Matemática</a></li><li><a href="https://users.ime.usp.br/~lem/ens-mat/inducaof.pdf" target="_blank" rel="noopener">IME-USP — Laboratório de Ensino de Matemática: Indução</a></li><li><a href="https://danhpaiva.github.io/una-mca-zensical-202602/aulas/12-aula/" target="_blank" rel="noopener">Matemática Computacional Aplicada — Indução Matemática e Recorrência</a></li></ul>`
            : '<p>Conteúdo baseado nos materiais das aulas anexados ao projeto. Os arquivos originais não estão embutidos nesta pasta do site.</p>'}
          <p>${m.scope === 'Aprofundamento complementar' ? 'O módulo está identificado como complementar para diferenciar a pesquisa externa do conteúdo apresentado nas aulas.' : 'As explicações e os exemplos adaptados são autorais e baseados no material de aula enviado.'}</p>
        </article>
      </div>
      <aside class="sidecol">
        <article class="panel testpanel">
          ${m.labs.length ? `
            <h2>Laboratório interativo</h2>
            <p>Altere as entradas e confira o raciocínio do modelo.</p>
            ${select('labChoice', 'Atividade', m.labs)}
            <div id="fields"></div>
            <button class="primary" id="run">Executar teste ↗</button>
            <button class="secondary" id="reset">Restaurar valores</button>
            <div id="result" class="result" role="status" aria-live="polite"></div>
            <div id="labDetails" class="lab-details"></div>
          ` : `
            <h2>Atividade de conferência</h2>
            <p>Este módulo apresenta o conteúdo de aula, o exemplo resolvido e a questão comentada. Um laboratório interativo específico será incluído somente quando estiver alinhado às operações demonstradas no material.</p>
          `}
        </article>
        <article class="panel">
          <h2>Você vai aprender</h2>
          <div class="tags">
            ${m.sections.map((section) => `<span class="tag">${section.title}</span>`).join('')}
          </div>
        </article>
        <article class="panel">
          <h2>Próximo passo</h2>
          <p>Compare este conceito com os outros módulos da biblioteca.</p>
          <button class="secondary" id="nextModule">Próximo módulo →</button>
        </article>
      </aside>
    </div>
    <aside class="notice">
      <b>Nota de rigor acadêmico</b>
      <p>Os valores e regras são exemplos didáticos. Não devem ser apresentados como dados reais ou algoritmos proprietários do YouTube.</p>
    </aside>
  `;
  if (m.labs.length) {
    mountLab(m);
    $('labChoice').onchange = () => mountLab(m, $('labChoice').value);
    $('run').onclick = () => runTest(activeLab);
    $('reset').onclick = () => mountLab(m, $('labChoice').value);
  }
  $('nextModule').onclick = () => openModule(id === modules.length ? modules[0].id : id + 1);
}
function result(msg, type = 'good') {
  $('result').textContent = msg;
  $('result').className = 'result show ' + type;
}

// Number('') retorna zero; campos vazios devem ser rejeitados.
function val(id) {
  const raw = $(id).value.trim();
  return raw === '' ? NaN : Number(raw);
}

function subscript(value) { return String(value).replace(/[0-9]/g, (digit) => '₀₁₂₃₄₅₆₇₈₉'[Number(digit)]); }
function formatNumber(value) {
  return value.toLocaleString('pt-BR', { maximumFractionDigits: 6 });
}

function showTable(caption, headers, rows, selected = -1) {
  $('labDetails').innerHTML = `
    <div class="table-scroll" tabindex="0" role="region" aria-label="${caption}">
      <table>
        <caption>${caption}</caption>
        <thead><tr>${headers.map((header) => `<th scope="col">${header}</th>`).join('')}</tr></thead>
        <tbody>${rows
          .map(
            (row, index) => `<tr ${index === selected ? 'class="current-row"' : ''}>
          ${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`,
          )
          .join('')}</tbody>
      </table>
    </div>`;
}

function table(headers,rows){return `<div class="table-scroll"><table><thead><tr>${headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
function truth(type){const n=type==='restricted'?2:3;return Array.from({length:2**n},(_,i)=>{const a=Array.from({length:n},(_,j)=>(i>>(n-j-1))&1);return [...a,calcBool(type,a)];});}
function calcBool(t,[a,b,c]){return t==='audience'?Number(a&&(!b||!c)):t==='captions'?Number(a&&(b||c)):Number(!(a&&b));}
function visuals(id){const svg=(body)=>`<svg viewBox="0 0 320 150" style="width:100%;max-width:420px;color:inherit" role="img" aria-label="Diagrama matemático">${body}</svg>`;const node=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="17" fill="#b91c32"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="white">${t}</text>`;const line=(x,y,a,b)=>`<path d="M${x} ${y} L${a} ${b}" stroke="currentColor" fill="none" stroke-width="2"/>`;
if(id===1)return svg(`<circle cx="125" cy="70" r="55" fill="#ef4444" fill-opacity=".24" stroke="#ef4444"/><circle cx="195" cy="70" r="55" fill="#64748b" fill-opacity=".35" stroke="#94a3b8"/><g fill="currentColor" text-anchor="middle" font-size="12"><text x="100" y="70">v1, v2</text><text x="160" y="70">v3, v4</text><text x="220" y="70">v5</text><text x="280" y="130">v6</text><text x="100" y="30">A</text><text x="220" y="30">B</text></g>`)+table(['Duração (min)','Tempo a 2x'],[[10,5],[20,10],[30,15]]);
if(id===2)return table(['V','K','C','S'],truth('audience'));
if(id===3)return '<h3>Legendas — tabela-verdade</h3>'+table(['D','S','B','L'],truth('captions'))+svg(`<g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 35 H85 M20 65 H85 M85 25 Q105 50 85 75 Q130 75 145 50 Q130 25 85 25 M145 50 H190 V65 H210 M20 105 H210 M210 45 H235 A40 40 0 0 1 235 125 H210 Z M275 85 H310"/></g><g fill="currentColor" font-size="12"><text x="8" y="35">S</text><text x="8" y="65">B</text><text x="8" y="105">D</text><text x="110" y="54">OR</text><text x="225" y="90">AND</text><text x="305" y="75">L</text></g>`)+'<h3>Modo restrito — tabela-verdade</h3>'+table(['M','R','V'],truth('restricted'))+svg(`<g fill="none" stroke="currentColor" stroke-width="2"><path d="M30 55 H110 M30 95 H110 M110 35 H145 A40 40 0 0 1 145 115 H110 Z M195 75 H280"/><circle cx="190" cy="75" r="5"/></g><g fill="currentColor"><text x="12" y="55">M</text><text x="12" y="95">R</text><text x="120" y="80">NAND</text><text x="285" y="80">V</text></g>`);
if(id===6)return '<h3>Matrizes A, B e A+B (milhares)</h3>'+[[[10,20],[30,40]],[[5,15],[10,20]],[[15,35],[40,60]]].map((r,i)=>`<p>${['A','B','A+B'][i]}</p>`+table(['Dia 1','Dia 2'],r)).join('');
if(id===7)return svg(line(110,75,30,75)+line(110,75,240,30)+line(110,75,240,120)+line(240,30,240,120)+node(110,75,'A')+node(30,75,'B')+node(240,30,'C')+node(240,120,'D'));
if(id===8)return table(['Semana','Inscritos'],[0,1,2,3,4,36].map(n=>[n,100+25*n]));return '';}
function fields(m){const t=m.test;const n=(id,label,v)=>input(id,label,String(v));const bin=(id,label,v)=>binarySelect(id,label,v);switch(t){case 'history':return '<p>Segunda (A): A, B, C, D.<br>Terça (B): C, D, E, F.</p>'+select('op','Operação',[['intersection','Interseção'],['union','União'],['a-b','Diferença A − B'],['b-a','Diferença B − A'],['symmetric','Diferença simétrica']]);case 'playlists':return select('op','Operação',[['intersection','Interseção'],['union','União'],['difference','Segundo conjunto menos primeiro'],['complement','Complementar do primeiro']]);case 'speed':return n('d','Duração em minutos',20);case 'audience':return bin('a','V: verificações concluídas',true)+bin('b','K: destinado a crianças',true)+bin('c','C: comentários ativados',true);case 'captions':return bin('a','D: legendas disponíveis',true)+bin('b','S: sempre exibir',false)+bin('c','B: solicitação CC',true);case 'restricted':return bin('a','M: sinalizado',true)+bin('b','R: modo restrito',true);case 'count':return n('q','Opções de qualidade',3)+n('v','Opções de velocidade',4)+n('n','Vídeos disponíveis',5)+n('p','Vídeos escolhidos',3);case 'prob':return n('n','Total de vídeos',10)+n('t','Tutoriais',3)+n('c','Curtos',4)+n('i','Em ambas categorias',1)+n('imp','Impressões',200)+n('click','Cliques',30);case 'matrix':return ['a11','a12','a21','a22','b11','b12','b21','b22'].map((x,i)=>n(x,x.toUpperCase(),[10,20,30,40,5,15,10,20][i])).join('');case 'system':return ['a','b','c','d','e','f'].map((x,i)=>n(x,['Coeficiente x (1ª)','Coeficiente y (1ª)','Coeficiente x (2ª)','Coeficiente y (2ª)','Total 1ª','Total 2ª'][i],[2,1,1,3,7,11][i])).join('');case 'paths':return '<p>Grafo fixo: AB, AC, AD, CD. Confira os caminhos de B a D.</p>';case 'growth':return n('n','Semanas',36);}}
function runTest(m){const t=m.test;const nums=(...ids)=>ids.map(val);const valid=(a)=>a.every(Number.isFinite);const ints=a=>valid(a)&&a.every(x=>Number.isSafeInteger(x)&&x>=0);const err=()=>result('Confira os valores informados.','bad');const fmt=formatNumber;
if(t==='history'){
 const a=['A','B','C','D'], b=['C','D','E','F'];
 const op=$('op').value;
 const r=op==='intersection'?a.filter(x=>b.includes(x)):op==='union'?[...new Set([...a,...b])]:op==='a-b'?a.filter(x=>!b.includes(x)):op==='b-a'?b.filter(x=>!a.includes(x)):[...a.filter(x=>!b.includes(x)),...b.filter(x=>!a.includes(x))];
 return result(`{${r.join(', ')}} — ${r.length} vídeos distintos.`);
}
if(t==='playlists'){const h=t==='history',a=h?[1,2,3,4,5]:[1,2,3,4],b=h?[4,5,6]:[3,4,5],u=Array.from({length:h?8:6},(_,i)=>i+1);const op=$('op').value;const r=op==='intersection'?a.filter(x=>b.includes(x)):op==='union'?[...new Set([...a,...b])]:op==='difference'?b.filter(x=>!a.includes(x)):u.filter(x=>!a.includes(x));return result(`{${r.map(x=>'v'+x).join(', ')}} — ${r.length} elementos.`);}
if(t==='speed'){const d=val('d');return Number.isFinite(d)&&d>=0?result(`f(${d}) = ${fmt(d/2)} minutos a 2x.`):err();}
if(['audience','captions','restricted'].includes(t)){const a=nums('a','b');if(t!=='restricted')a.push(val('c'));const rows=truth(t);showTable('Tabela-verdade',t==='audience'?['V','K','C','S']:t==='captions'?['D','S','B','L']:['M','R','V'],rows,rows.findIndex(r=>a.every((v,i)=>r[i]===v)));return result('Saída do modelo: '+calcBool(t,a));}
if(t==='count'){const a=nums('q','v','n','p');const [q,v,n,p]=a;if(!ints(a)||p>n||n>100||q<1||v<1)return err();const fact=n=>{let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r;};const ar=fact(n)/fact(n-p);return result(`PFC: ${BigInt(q)*BigInt(v)}; arranjo: ${ar}; combinação: ${ar/fact(p)}; permutação: ${fact(n)}.`);}
if(t==='prob'){const a=nums('n','t','c','i','imp','click');const [n,t,c,i,imp,click]=a;if(!ints(a)||!n||!imp||i>Math.min(t,c)||t+c-i>n||click>imp)return err();return result(`P(T)=${fmt(t/n*100)}%; complementar=${fmt((1-t/n)*100)}%; união=${fmt((t+c-i)/n*100)}%; taxa de cliques=${fmt(click/imp*100)}%.`);}
if(t==='matrix'){const a=nums('a11','a12','a21','a22','b11','b12','b21','b22');if(!valid(a)||a.some(x=>x<0))return err();const r=a.slice(0,4).map((x,i)=>x+a[i+4]);showTable('A+B',['Dia 1','Dia 2'],[r.slice(0,2),r.slice(2)]);return result('Soma elemento a elemento (milhares).');}
if(t==='system'){const a=nums('a','b','c','d','e','f');if(!valid(a))return err();const [x,y,z,w,e,f]=a,det=x*w-y*z;if(det===0)return result('Determinante zero: não há solução única.','bad');return result(`det=${fmt(det)}; x=${fmt((e*w-y*f)/det)}; y=${fmt((x*f-e*z)/det)}.`);}
if(t==='paths'){showTable('Caminhos',['Caminho','Arestas'],[['B–A–D',2],['B–A–C–D',3]]);return result('Menor caminho: B–A–D, 2 arestas.');}
if(t==='growth'){const n=val('n');if(!ints([n])||n>1000000)return err();const rows=Array.from({length:Math.min(n+1,10)},(_,i)=>[i,100+25*i]);if(n>=10)rows.push([n,100+25*n]);showTable('Evolução (semanas selecionadas)',['Semana','Inscritos'],rows);return result(`I(${n}) = 100 + 25·${n} = ${100+25*n}. Marco de 1.000: 36 semanas.`);}}
$('search').addEventListener('input', render);
$('clear').onclick = () => {
  $('search').value = '';
  render();
  $('search').focus();
};
$('topics').onclick = () => {
  mode = 'topics';
  $('topics').classList.add('selected');
  $('situations').classList.remove('selected');
  render();
};
$('situations').onclick = () => {
  mode = 'situations';
  $('situations').classList.add('selected');
  $('topics').classList.remove('selected');
  render();
};
$('back').onclick = () => view('home');
document.querySelectorAll('.navbtn').forEach((b) => (b.onclick = () => view(b.dataset.view)));
$('homeLink').onclick = (e) => {
  e.preventDefault();
  view('home');
};
$('mobile').onclick = () => {
  const open = $('nav').classList.toggle('open');
  $('mobile').setAttribute('aria-expanded', String(open));
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('nav').classList.contains('open')) {
    $('nav').classList.remove('open');
    $('mobile').setAttribute('aria-expanded', 'false');
    $('mobile').focus();
  }
});
renderCourseContext();
render();
