import React from 'react';
import './Testimonial_Section.css';
import { FaStar } from 'react-icons/fa';

type Testimonial = {
    id: number;
    quote: string;
    name: string;
    role: string;
    company: string;
    image: string;
    rating: number;
};

const testimonials: Testimonial[] = [
    {
        id: 1,
        quote: 'JobConnect helped me find my dream job in just two weeks! The platform is incredibly intuitive and the job matches were spot on.',
        name: 'Sarah Johnson',
        role: 'Senior UX Designer',
        company: 'TechSolutions Inc.',
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
        rating: 5
    },
    {
        id: 2,
        quote: 'As an employer, we found three perfect candidates for our open positions within days of posting. The quality of applicants was exceptional.',
        name: 'Michael Chen',
        role: 'HR Director',
        company: 'InnovateCorp',
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        rating: 5
    },
    {
        id: 3,
        quote: 'The career resources and interview preparation tools gave me the confidence to land a 30% salary increase at my new position.',
        name: 'David Rodriguez',
        role: 'Software Engineer',
        company: 'DataSystems',
        image: 'https://randomuser.me/api/portraits/men/75.jpg',
        rating: 4
    },
    {
        id: 4,
        quote: 'I was able to transition careers completely thanks to the learning paths and job matching algorithm. Life-changing platform!',
        name: 'Emily Wilson',
        role: 'Product Manager',
        company: 'DigitalCreations',
        image: 'https://randomuser.me/api/portraits/women/63.jpg',
        rating: 5
    },
];

const TestimonialSection: React.FC = () => {
    return (
        <section className="testimonial-section">
            <div className="testimonial-header">
                <div className="testimonial-subheading">Success Stories</div>
                <h2 className="testimonial-title">Trusted by Job Seekers & Employers</h2>
                <p className="testimonial-description">
                    Don't just take our word for it. Here's what our community has to say about their JobConnect experience.
                </p>
            </div>

            <div className="testimonial-cards">
                {testimonials.map(({ id, quote, name, role, company, image, rating }) => (
                    <div key={id} className="testimonial-card">
                        <div className="testimonial-quote">{quote}</div>
                        <div className="testimonial-user">
                            <img src={image} alt={name} className="testimonial-avatar" />
                            <div className="testimonial-user-info">
                                <div className="testimonial-user-name">{name}</div>
                                <div className="testimonial-user-role">{role} at {company}</div>
                                <div className="testimonial-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className="star-icon"
                                            color={i < rating ? '#fbbf24' : '#e5e7eb'}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TestimonialSection;