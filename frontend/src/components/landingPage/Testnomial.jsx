import React from 'react'

const testimonials = [
  {
    name: 'Jacob William',
    role: 'SELLING AGENTS',
    image: 'https://randomuser.me/api/portraits/men/11.jpg',
    feedback:
      'Precious ipsum dolor sit amet consectetur adipisicing elit, sed dos mod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Kelian Anderson',
    role: 'SELLING AGENTS',
    image: 'https://randomuser.me/api/portraits/men/12.jpg',
    feedback:
      'Precious ipsum dolor sit amet consectetur adipisicing elit, sed dos mod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Adam Joseph',
    role: 'SELLING AGENTS',
    image: 'https://randomuser.me/api/portraits/men/13.jpg',
    feedback:
      'Precious ipsum dolor sit amet consectetur adipisicing elit, sed dos mod tempor incididunt ut labore et dolore magna aliqua.',
  },
];
const Testnomial = () => {
  return (
    <>
        <div className=" py-5 text-center"style={{ backgroundColor: '#f1f6f7' }}>
        <div className="container">
        <span className="badge bg-danger-subtle text-danger mb-2">Our Testnomial</span>
      <h2 className="fw-bold mb-4">Clients Feedback</h2>
      <div className="row g-4 justify-content-center" data-aos="fade-up"
     data-aos-duration="1000">
        {testimonials.map((item, index) => (
          <div className="col-md-4" key={index}>
            <div className="bg-white rounded shadow p-4 h-100 text-start testnomial">
              <p className="fs-4 text-muted">❝</p>
              <p className="text-secondary">{item.feedback}</p>
              <div className="d-flex align-items-center mt-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="rounded-circle "
                  width="50"
                  height="50"
                />
                <div>
                  <h6 className="mb-0 fw-bold">{item.name}</h6>
                  <small className="text-muted">{item.role}</small>
                </div>
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
    </>
  )
}

export default Testnomial
