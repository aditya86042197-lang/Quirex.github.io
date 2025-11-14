import React from 'react'
import CountUp from 'react-countup';
const stats = [
  {
  img:'c11.png',
  value: '560',
  label: 'Total Area Sq'
  },
  {
  img: 'c2.png',
  value: '197',
  label: 'Apartments Sold'
  },
  {
  img: 'c3.png',
  value: '268',
  label: 'Total Constructions'
  },
  {
  img: 'c4.png',
  value: '340',
  label: 'Apartio Rooms'
  }
];
const Counter = () => {
  return (
    <>
    <section className="py-5" style={{ backgroundColor: '#f1f6f7' }}>
    <div className="container">
    <div className="row text-center">
    {stats.map((item, index) => (
        <div key={index} className="col-6 col-md-3 mb-4">
          <img
          src={item.img}
          alt={item.title}
          style={{ width: '80px', height: '80px', objectFit: 'contain' }}
          />
        <h3 className="fw-bold mt-3">
        <CountUp end={item.value}
          duration={2}
          separator=','/>k+

        </h3>
        <p className="text-muted">{item.label}</p>
        </div>
    ))}
    </div>
</div>
</section>
</>
  )
}

export default Counter
