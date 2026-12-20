import './App.css'

function App() {
  const products = [
    {
      title: 'Ladies Wear',
      description: 'Customised ladies apparel manufacturing.',
      image: 'https://images.squarespace-cdn.com/content/v1/600ff87f2fdc3d6dff8db330/0e4e82ab-8cc7-4f27-b6a5-375548647e13/lifemix._photorealistic_packed_clothing_rail_in_a_plain_white_e54167af-cebf-4497-832b-4cbf7fb456ff_1.png'
    },
    {
      title: "Men's Wear",
      description: 'Quality menswear for bulk production.',
      image: 'https://www.grayers.com/cdn/shop/files/12.13_MOB_Slider_1024x1024.jpg?v=1703268934'
    },
    {
      title: 'Kids Wear',
      description: 'Comfortable and customised childrenswear.',
      image: 'https://media.idkids.fr/media/content/cms/FR/Homepage/PE19/S09_MajOptimismBasicsV2/images/maj.jpg'
    },
    {
      title: 'Sportswear',
      description: 'Functional sportswear and active apparel.',
      image: 'https://www.alisports.pk/cdn/shop/collections/IMG-5863.jpg?v=1727048770'
    }
  ]

  const infrastructure = [
    {
      number: '01',
      title: 'Manufacturing Facility',
      description: 'Organised garment production facilities supporting bulk manufacturing.',
      image: 'https://www.dipsbd.com/wp-content/uploads/2024/11/DeWatermark.ai_1732033303898.png'
    },
    {
      number: '02',
      title: 'Fabric Cutting',
      description: 'Fabric spreading, measurement and precision cutting for garment production.',
      image: 'https://static.wixstatic.com/media/aab5d1_b4ec098d1abc481c9ef2d4c98158d3f0~mv2.jpg/v1/fit/w_1050%2Ch_700%2Cq_90%2Cenc_avif%2Cquality_auto/aab5d1_b4ec098d1abc481c9ef2d4c98158d3f0~mv2.jpg'
    },
    {
      number: '03',
      title: 'Stitching Facilities',
      description: 'Industrial sewing machines and skilled garment stitching operations.',
      image: 'https://texfash.com/sites/texfash/files/styles/main/public/images/2026/02/18/20260218-nepal-01.jpg?itok=6p6QxsLa'
    },
    {
      number: '04',
      title: 'Quality Inspection',
      description: 'Careful inspection of finished garments to maintain quality standards.',
      image: 'https://fitinline.com/data/article/discover/garment-quality-control-process-step-by-step-discover.webp'
    },
    {
      number: '05',
      title: 'Ironing & Finishing',
      description: 'Professional garment pressing and finishing before final packing.',
      image: 'https://www.scmgarments.com/images/infrastructure/garments/finishing.jpg'
    },
    {
      number: '06',
      title: 'Packing & Dispatch',
      description: 'Neatly folded, packed and prepared garments for customer dispatch.',
      image: 'https://nspmills.in/assets/img/works/home-packing.jpg'
    }
  ]

  const strengths = [
    {
      title: '25+ Years of Experience',
      description: 'Over 25 years of organisational experience and management expertise.'
    },
    {
      title: 'Quality Commitment',
      description: 'Attention to quality throughout the garment manufacturing process.'
    },
    {
      title: 'On-Time Delivery',
      description: 'Commitment to agreed production and delivery schedules.'
    },
    {
      title: 'Flexible Manufacturing',
      description: 'Our own manufacturing unit supported by outside manufacturing partners.'
    }
  ]

  const process = [
    'Fabric Procurement',
    'Product Sampling',
    'Fabric Cutting',
    'Stitching',
    'Quality Checking',
    'Ironing & Finishing',
    'Packing',
    'Dispatch'
  ]

  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          <h2>SG GARMENTS</h2>
          <span>MANUFACTURE & EXPORTS</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#capacity">Manufacturing Capacity</a>
          <a href="#infrastructure">Infrastructure</a>
          <a href="#process">Our Process</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Contact Us
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero hero-banner" id="home">

        <div className="hero-image">
          <img
            src="https://tagunlimitedclothing.com/hero-poster.webp"
            alt="Garment manufacturing production"
          />
        </div>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="tagline">
            25+ YEARS OF GARMENT INDUSTRY EXPERIENCE
          </p>

          <h1>
            YOUR GARMENT
            <br />
            MANUFACTURING
            <br />
            PARTNER
          </h1>

          <p className="hero-description">
            We manufacture customised garments for bulk
            requirements with a commitment to quality,
            skilled workmanship and on-time delivery.
          </p>

          <p className="hero-description">
            From fabric procurement to finished garments,
            SG Garments delivers dependable manufacturing
            solutions.
          </p>

          <a href="#contact" className="primary-button">
            Get in Touch →
          </a>
        </div>

      </section>

      {/* Company Highlights */}
      <section className="highlights">
        <div>
          <h2>25+</h2>
          <p>Years of Experience</p>
        </div>

        <div>
          <h2>7,000</h2>
          <p>Sq. Ft. Factory Area</p>
        </div>

        <div>
          <h2>500+</h2>
          <p>Minimum Order Quantity</p>
        </div>

        <div>
          <h2>1,00,000</h2>
          <p>Bulk Order Scale</p>
        </div>
      </section>

      {/* About Us */}
      <section className="about-section" id="about">
        <div className="about-content">
          <p className="section-tag">GET TO KNOW US</p>

          <h3>
            Experience That Builds Trust.
            Quality That Builds Relationships.
          </h3>

          <p>
            SG Garments is a garment manufacturing
            organisation with over 25 years of
            organisational experience and industry expertise.
          </p>

          <p>
            We specialise in customised bulk garment
            manufacturing across various product categories,
            supported by comprehensive production facilities
            and manufacturing partnerships.
          </p>

          <p>
            From fabric procurement and product sampling
            to stitching, quality inspection, finishing
            and dispatch, we focus on delivering garments
            that meet customer requirements.
          </p>

          <p>
            Quality workmanship and commitment to
            on-time delivery remain at the heart of
            our organisation.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="products" id="products">
        <p className="section-tag">WHAT WE MANUFACTURE</p>

        <h2>Our Product Categories</h2>

        <p>
          Customised garment manufacturing to meet
          diverse customer requirements.
        </p>

        <div className="product-grid">
          {products.map((item) => (
            <div className="product-card" key={item.title}>
              <img
                src={item.image}
                alt={item.title}
              />

              <div className="product-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing Capacity */}
      <section className="capacity-section" id="capacity">
        <div className="capacity-heading">
          <p className="section-tag">OUR PRODUCTION STRENGTH</p>

          <h2>Manufacturing Capacity</h2>

          <p>
            Our manufacturing infrastructure supports different stages
            of garment production, from fabric preparation to finished garments.
          </p>
        </div>

        <div className="capacity-grid">
          <div className="capacity-item">
            <h3>7,000</h3>
            <p>Sq. Ft. Factory Area</p>
          </div>

          <div className="capacity-item">
            <h3>15</h3>
            <p>Juki Sewing Machines</p>
          </div>

          <div className="capacity-item">
            <h3>16</h3>
            <p>Siruba Overlock Machines</p>
          </div>

          <div className="capacity-item">
            <h3>8</h3>
            <p>Juki Flatlock Machines</p>
          </div>

          <div className="capacity-item">
            <h3>3</h3>
            <p>Fabric Cutting Tables</p>
          </div>

          <div className="capacity-item">
            <h3>5</h3>
            <p>Garment Checking Tables</p>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="infrastructure" id="infrastructure">
        <p className="section-tag">OUR MANUFACTURING STRENGTH</p>

        <h2>Infrastructure & Facilities</h2>

        <p className="infrastructure-intro">
          Our manufacturing infrastructure supports
          different stages of garment production,
          from fabric preparation to finished garments.
        </p>

        <div className="infrastructure-grid">
          {infrastructure.map((item) => (
            <div className="infrastructure-card" key={item.number}>

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="infrastructure-card-content">
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <p className="section-tag">OUR COMMITMENT</p>

        <h2>Why Choose SG Garments?</h2>

        <div className="strengths-grid">
          {strengths.map((item) => (
            <div className="strength-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="process" id="process">
        <p className="section-tag">HOW WE WORK</p>

        <h2>From Fabric to Finished Garments</h2>

        <div className="process-grid">
          {process.map((step, index) => (
            <div className="process-card" key={step}>
              <span>
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <p className="section-tag">CONNECT WITH SG GARMENTS</p>

        <h2>Let's Build a Strong Business Relationship</h2>

        <p className="contact-intro">
          Looking for a reliable bulk garment manufacturing partner?
          Connect with our organisation to discuss your requirements.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>Call Us</h3>
            <p>96261 77788</p>
            <a href="tel:+919626177788">
              Contact Our Team →
            </a>
          </div>

          <div className="contact-card">
            <h3>Email Us</h3>
            <p>sggarmentskk2020@gmail.com</p>
            <a href="mailto:sggarmentskk2020@gmail.com">
              Send an Email →
            </a>
          </div>

          <div className="contact-card">
            <h3>Visit Us</h3>
            <p>
              393/1, Sri Nagar Pallivasal Street,
              Pitchampalayam Puthur, Tiruppur - 641 603.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-content">

          <div className="footer-brand">
            <h2>SG GARMENTS</h2>
            <p>MANUFACTURE & EXPORTS</p>
            <span>Your Trusted Garment Manufacturing Partner.</span>
          </div>

          <div className="footer-contact">
            <h3>Contact Information</h3>
            <p>Phone: 96261 77788</p>
            <p>Email: sggarmentskk2020@gmail.com</p>
            <p>Tiruppur - 641 603, Tamil Nadu, India.</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 SG Garments. All Rights Reserved.</p>
        </div>
      </footer>

    </div>
  )
}

export default App 
