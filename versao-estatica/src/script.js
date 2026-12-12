document.documentElement.classList.add('js');

// "Um dia com a gente": abas
const abas = [...document.querySelectorAll('[data-aba]')];
if (abas.length) {
  const lista = abas[0].parentElement;
  lista.setAttribute('role', 'tablist');
  const escolher = (indice) => {
    abas.forEach((aba, i) => {
      const ativa = i === indice;
      aba.setAttribute('aria-selected', String(ativa));
      aba.tabIndex = ativa ? 0 : -1;
      document.getElementById('dia-' + aba.dataset.aba).hidden = !ativa;
    });
  };
  abas.forEach((aba, i) => {
    const painel = document.getElementById('dia-' + aba.dataset.aba);
    aba.id = 'aba-' + aba.dataset.aba;
    aba.setAttribute('role', 'tab');
    aba.setAttribute('aria-controls', painel.id);
    painel.setAttribute('role', 'tabpanel');
    painel.setAttribute('aria-labelledby', aba.id);
    aba.addEventListener('click', () => escolher(i));
    aba.addEventListener('keydown', (e) => {
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!passo) return;
      const proxima = (i + passo + abas.length) % abas.length;
      escolher(proxima);
      abas[proxima].focus();
    });
  });
  escolher(0);
}

// "Reservar este passeio" já deixa o destino escolhido no formulário
document.querySelectorAll('[data-destino]').forEach((link) => {
  link.addEventListener('click', () => {
    const campo = document.querySelector('select[name="destino"]');
    if (campo) campo.value = link.dataset.destino;
  });
});

// Formulários: montam a mensagem e abrem o WhatsApp
document.querySelectorAll('form.pedido').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const linhas = [form.dataset.abertura];
    form.querySelectorAll('[data-rotulo]').forEach((campo) => {
      let valor = campo.value.trim();
      if (!valor) return;
      if (campo.type === 'date') valor = valor.split('-').reverse().join('/');
      linhas.push(campo.dataset.rotulo + ': ' + valor);
    });
    const retorno = form.querySelector('.retorno');
    retorno.hidden = false;
    const numero = document.body.dataset.zap;
    if (!numero) {
      retorno.textContent = 'O envio ainda não está disponível.';
      return;
    }
    const url = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(linhas.join('\n'));
    retorno.textContent = 'Abrindo o WhatsApp. ';
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Se não abrir, toque aqui.';
    link.style.textDecoration = 'underline';
    retorno.append(link);
    window.open(url, '_blank', 'noopener');
  });
});
