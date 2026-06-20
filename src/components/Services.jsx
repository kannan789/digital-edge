function Services() {
    const services = [
      {
        title: "Website Development",
        description:
          "Custom responsive websites built using modern technologies."
      },
      {
        title: "Web Design",
        description:
          "Professional UI/UX design focused on conversion and usability."
      },
      {
        title: "Digital Marketing",
        description:
          "SEO, PPC, Social Media Marketing and Lead Generation."
      }
    ];
  
    return (
      <section id="services" className="section light">
        <div className="container">
          <h2>Our Services</h2>
  
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="card" key={index}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export default Services;