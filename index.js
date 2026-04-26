class ImageGallery extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .container {
          display: flex;
          gap: 15px;
          justify-content: center;
          padding: 10px;
          /* Default behavior: wrap */
          flex-wrap: wrap;
        }

        .container img {
          flex: 1 1 auto; /* Allows growth and shrinking */
          object-fit: contain;
          transition: transform 0.2s ease;
          margin: 0 10px;
          
          /* Default sizes for tablet portrait and above */
          min-width: 200px; 
          max-width: 300px;
          min-height: 100px;
          max-height: 150px;
        }

        .container img:hover {
          transform: scale(1.02);
        }

        /* Breakpoint for Smartphones (767px and below) */
        @media (max-width: 767px) {
          .container img {
            /* Reduce heights to stop them from dominating the small screen */
            min-height: 60px; 
            max-height: 90px;
            
            /* Optionally, you can also reduce the min-width so they fit better */
            min-width: 140px; 
          }
        }

        /* Breakpoint for Landscape iPad (1024px) and above */
        @media (min-width: 1024px) {
          .container {
            /* Force images to stay on a single line */
            flex-wrap: nowrap; 
          }
          .container img {
            /* Remove the min-width constraint so Flexbox can scale them down to fit the single row */
            min-width: 0; 
          }
        }
      </style>

      <div class="container">
        <img src="https://static.wixstatic.com/media/1de5ae_f2595bec4f6b4e76b22f5db2338a3ef0~mv2.png" alt="The NeuroStudio Logo">
        <img src="https://static.wixstatic.com/media/1de5ae_d310cfb7a0914ab19c97134b385b03b0~mv2.png" alt="The Physiotherapy & Pilates Rehabilition Centre Logo">
        <img src="https://static.wixstatic.com/media/1de5ae_978f6b1cd8764195a6efc50e0e91dd42~mv2.jpg" alt="National Pilates Certification Program Logo">
        <img src="https://static.wixstatic.com/media/1de5ae_91d07ba21a9b4f76a134f800a37eb02a~mv2.png" alt="Active IQ Logo">
        <img src="https://static.wixstatic.com/media/1de5ae_7a20f48ab84a44e097b5835c86fb205c~mv2.png" alt="Parkinson's UK logo">
      </div>
    `;
  }
}

customElements.define('image-gallery', ImageGallery);
