import React from 'react';

export const Contact: React.FC = () => {
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        (event.target as HTMLFormElement).reset();
    };

    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-20">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-4xl font-extrabold text-gray-900">Get In Touch</h2>
                <p className="mt-4 text-lg text-gray-600">
                    Have questions or feedback? We'd love to hear from you.
                </p>
            </div>
            <div className="mt-12 max-w-lg mx-auto">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-y-6">
                    <div>
                        <label htmlFor="full-name" className="sr-only">Full name</label>
                        <input
                            type="text"
                            name="full-name"
                            id="full-name"
                            autoComplete="name"
                            required
                            className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border-gray-300 rounded-md bg-white text-gray-900"
                            placeholder="Full name"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="sr-only">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border-gray-300 rounded-md bg-white text-gray-900"
                            placeholder="Email"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="sr-only">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            required
                            className="block w-full shadow-sm py-3 px-4 placeholder-gray-500 focus:ring-red-500 focus:border-red-500 border border-gray-300 rounded-md bg-white text-gray-900"
                            placeholder="Message"
                        ></textarea>
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};