export function keepOnlyNumbers(value: string): string {
    return value.replace(/\D/g, '');
}

export function handleNumericInput(elId: string) {

    const el = getEl(elId) as HTMLInputElement

    if (el) {
        // remove qualquer caractere não numérico
        const numericValue = keepOnlyNumbers(el.value);

        // atualiza o valor do input, caso haja alguma remoção
        if (el.value !== numericValue) {
            el.value = numericValue;
        }
    }
}

export function getEl(id: string): HTMLElement | null {
    return document.getElementById(id);
}