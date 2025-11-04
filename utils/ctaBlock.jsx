class CTABlock {
    static get toolbox() {
        return {
            title: 'Call to Action',
            icon: '<svg width="17" height="15" viewBox="0 0 17 15"><path d="M8.5 0L0 7.5 8.5 15 17 7.5z"/></svg>',
        };
    }

    constructor({ data, api }) {
        this.data = {
            text: data.text || 'Enter your call to action...',
            buttonText: data.buttonText || 'Click Here',
            url: data.url || '',
        };
        this.api = api;
        this.wrapper = null;
    }

    render() {
        this.wrapper = document.createElement('div');
        this.wrapper.classList.add('cta-block', 'p-4', 'bg-blue-100', 'rounded-md', 'my-2');

        const textInput = document.createElement('input');
        textInput.type = 'text';
        textInput.value = this.data.text;
        textInput.classList.add('w-full', 'p-2', 'mb-2', 'border', 'rounded');
        textInput.placeholder = 'CTA Text';
        textInput.addEventListener('input', (e) => {
            this.data.text = e.target.value;
        });

        const buttonInput = document.createElement('input');
        buttonInput.type = 'text';
        buttonInput.value = this.data.buttonText;
        buttonInput.classList.add('w-full', 'p-2', 'mb-2', 'border', 'rounded');
        buttonInput.placeholder = 'Button Text';
        buttonInput.addEventListener('input', (e) => {
            this.data.buttonText = e.target.value;
        });

        const urlInput = document.createElement('input');
        urlInput.type = 'url';
        urlInput.value = this.data.url;
        urlInput.classList.add('w-full', 'p-2', 'mb-2', 'border', 'rounded');
        urlInput.placeholder = 'Button URL';
        urlInput.addEventListener('input', (e) => {
            this.data.url = e.target.value;
        });

        const preview = document.createElement('div');
        preview.classList.add('text-center', 'mt-2');
        preview.innerHTML = `
        <p class="text-lg font-semibold">${this.data.text}</p>
        <a href="${this.data.url}" class="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          ${this.data.buttonText}
        </a>
      `;

        this.wrapper.appendChild(textInput);
        this.wrapper.appendChild(buttonInput);
        this.wrapper.appendChild(urlInput);
        this.wrapper.appendChild(preview);

        return this.wrapper;
    }

    save(blockContent) {
        return {
            text: blockContent.querySelector('input[type="text"]').value,
            buttonText: blockContent.querySelector('input[type="text"]:nth-child(2)').value,
            url: blockContent.querySelector('input[type="url"]').value,
        };
    }
}

export default CTABlock;