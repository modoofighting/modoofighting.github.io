const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const submitButton = contactForm.querySelector('button[type="submit"]');
const contactFields = [
    { input: contactForm.elements.namedItem('name'), requiredMessage: '이름을 입력해 주세요.' },
    { input: contactForm.elements.namedItem('email'), requiredMessage: '이메일을 입력해 주세요.' },
    { input: contactForm.elements.namedItem('message'), requiredMessage: '메시지를 입력해 주세요.' },
];

contactForm.noValidate = true;

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    contactStatus.textContent = '';
    let firstInvalidField;
    for (const { input, requiredMessage } of contactFields) {
        input.setCustomValidity(input.value.trim() ? '' : requiredMessage);
        if (!input.validity.valid && !firstInvalidField) {
            firstInvalidField = input;
        }
    }
    if (firstInvalidField) {
        contactStatus.textContent = firstInvalidField.validity.typeMismatch
            ? '올바른 이메일 형식이 아닙니다. (예: example@email.com)'
            : firstInvalidField.validationMessage;
        firstInvalidField.focus();
        return;
    }

    const payload = Object.fromEntries(
        contactFields.map(({ input }) => [input.name, input.value.trim()])
    );

    submitButton.disabled = true;
    contactStatus.textContent = '보내는 중...';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });
        if (!response.ok) {
            throw new Error('Form submission failed');
        }
        contactForm.reset();
        contactStatus.textContent = payload.name + '님, 메시지가 전송되었습니다. 감사합니다!';
    } catch {
        contactStatus.textContent = '메시지를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.';
    } finally {
        submitButton.disabled = false;
    }
});
