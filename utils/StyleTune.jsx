class StyleTune {
  static get isTune() {
    return true;
  }

  constructor({ api, data, config, block }) {
    this.api = api;
    this.data = {
      textColor: data?.textColor || "#000000",
      fontSize: data?.fontSize || "16",
      alignment: data?.alignment || "left",
      backgroundColor: data?.backgroundColor || "transparent",
    };
    this.block = block;
    this.config = config;
  }

  render() {
    const wrapper = document.createElement("div");
    wrapper.classList.add(
      "style-tune",
      "flex",
      "flex-col",
      "p-2",
      "bg-gray-100",
      "rounded",
      "mt-2"
    );

    // Text Color
    const colorLabel = document.createElement("label");
    colorLabel.textContent = "Text Color";
    colorLabel.classList.add("text-sm", "font-medium", "mb-1");
    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.value = this.data.textColor;
    colorInput.classList.add("w-full", "p-1", "mb-2");
    colorInput.addEventListener("change", (e) => {
      this.data.textColor = e.target.value;
      this.updateBlockStyle();
    });

    // Font Size
    const sizeLabel = document.createElement("label");
    sizeLabel.textContent = "Font Size (px)";
    sizeLabel.classList.add("text-sm", "font-medium", "mb-1");
    const sizeInput = document.createElement("input");
    sizeInput.type = "number";
    sizeInput.value = this.data.fontSize;
    sizeInput.min = "12";
    sizeInput.max = "48";
    sizeInput.classList.add("w-full", "p-1", "mb-2");
    sizeInput.addEventListener("change", (e) => {
      this.data.fontSize = e.target.value;
      this.updateBlockStyle();
    });

    // Alignment
    const alignLabel = document.createElement("label");
    alignLabel.textContent = "Alignment";
    alignLabel.classList.add("text-sm", "font-medium", "mb-1");
    const alignSelect = document.createElement("select");
    alignSelect.classList.add("w-full", "p-1", "mb-2");
    ["left", "center", "right"].forEach((option) => {
      const opt = document.createElement("option");
      opt.value = option;
      opt.textContent = option.charAt(0).toUpperCase() + option.slice(1);
      if (option === this.data.alignment) opt.selected = true;
      alignSelect.appendChild(opt);
    });
    alignSelect.addEventListener("change", (e) => {
      this.data.alignment = e.target.value;
      this.updateBlockStyle();
    });

    // Background Color
    const bgLabel = document.createElement("label");
    bgLabel.textContent = "Background Color";
    bgLabel.classList.add("text-sm", "font-medium", "mb-1");
    const bgInput = document.createElement("input");
    bgInput.type = "color";
    bgInput.value = this.data.backgroundColor;
    bgInput.classList.add("w-full", "p-1", "mb-2");
    bgInput.addEventListener("change", (e) => {
      this.data.backgroundColor = e.target.value;
      this.updateBlockStyle();
    });

    wrapper.appendChild(colorLabel);
    wrapper.appendChild(colorInput);
    wrapper.appendChild(sizeLabel);
    wrapper.appendChild(sizeInput);
    wrapper.appendChild(alignLabel);
    wrapper.appendChild(alignSelect);
    wrapper.appendChild(bgLabel);
    wrapper.appendChild(bgInput);

    return wrapper;
  }

  updateBlockStyle() {
    const blockElement = this.block.holder;
    if (blockElement) {
      blockElement.style.color = this.data.textColor;
      blockElement.style.fontSize = `${this.data.fontSize}px`;
      blockElement.style.textAlign = this.data.alignment;
      blockElement.style.backgroundColor = this.data.backgroundColor;
    }
  }

  save() {
    return this.data;
  }
}

export default StyleTune;
