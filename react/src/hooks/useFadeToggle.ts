import { getEl } from '@/utils/dom';

// função para limpar os campos de determinado elemento HTML pai
const clearFormFields = (element: HTMLElement) => {

    // seleciona todos os elementos filhos do elemento HTML a serem limpos
    const fields = element.querySelectorAll(
        'input[type="text"], input[type="password"], input[type="number"], input[type="email"], select, textarea'
    );

    fields.forEach(field => {
        const el = field as HTMLInputElement  | HTMLSelectElement  | HTMLTextAreaElement;

        // limpa os campos de acordo com o seu tipo
        if (el.tagName === 'SELECT') { // campos select
            const selectEl = el as HTMLSelectElement;
            const defaultOption = selectEl.querySelector('option[value=""]');
            if (defaultOption) {
                selectEl.value = '';
            }
        } else { // campos input / textarea
            el.value = '';
        }
    });
};

// função para executar efeito de fadeOut / fadeIn entre elementos na DOM
export function useFadeToggle() {

    const toggleVisibility = (fromId: string, toId: string) => {
        
        const fromEl = getEl(fromId); // identifica o elemento a esconder
        const toEl = getEl(toId); // identifica o elemento a exibir

        if (!fromEl || !toEl) return;

        // aplica o fadeOut no elemento atual
        fromEl.classList.add('opacity-0');
        fromEl.classList.remove('opacity-100');

        // espera a transição de fadeOut terminar (1000ms) antes de esconder o elemento
        setTimeout(() => {
            fromEl.classList.add('hidden');

            // prepara o próximo elemento para o fadeIn, removendo a classe 'hidden'
            toEl.classList.remove('hidden');

            // limpa os campos do elemento que foi escondido.
            clearFormFields(fromEl);

            // garante que a classe 'hidden' seja removida, para o navegador iniciar a transição entre os elementos
            void toEl.offsetWidth;

            // aplica o fadeIn no próximo elemento
            toEl.classList.remove("opacity-0");
            toEl.classList.add("opacity-100");
        }, 700);
    };

    return { toggleVisibility };
}