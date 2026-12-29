import { useState } from 'react';
import { phoneUrl } from './profile';
import { motion as Motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';

const Contact = () => {
    const [status, setStatus] = useState('idle');

    async function submit(event) {
        event.preventDefault();
        if (status === 'sending') return;
        const form = event.currentTarget;
        const body = JSON.stringify(Object.fromEntries(new FormData(form)));
        setStatus('sending');
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body,
            });
            if (response.status === 429) return setStatus('limited');
            if (response.status === 400) return setStatus('invalid');
            if (!response.ok || !(await response.json()).sent) return setStatus('error');
            form.reset();
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    }

    return (
        <section id="contact" className="py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <Motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl sm:text-5xl font-bold mb-6 font-orbitron">Let's <span className="text-gradient">Connect</span></h2>
                    <p className="text-gray-400 mb-8 max-w-md">
                        I am currently seeking a summer internship or new opportunities.
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="space-y-4">
                        <a href="mailto:rajarajendraprasad123@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 glass rounded-xl w-fit max-w-full [overflow-wrap:anywhere]">
                            <div className="w-10 h-10 rounded-full bg-neon-blue/10 flex items-center justify-center text-neon-blue">
                                <Mail size={20} />
                            </div>
                            <span>rajarajendraprasad123@gmail.com</span>
                        </a>

                        <a href={phoneUrl} className="flex items-center gap-4 text-gray-300 hover:text-white p-4 glass rounded-xl w-fit max-w-full [overflow-wrap:anywhere]">
                            <div className="w-10 h-10 rounded-full bg-neon-purple/10 flex items-center justify-center text-neon-purple">
                                <Phone size={20} />
                            </div>
                            <span>8985269777</span>
                        </a>
                    </div>
                </Motion.div>

                <Motion.form
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass p-4 sm:p-8 rounded-3xl space-y-6"
                    onSubmit={submit}
                >
                    <input hidden tabIndex={-1} autoComplete="off" name="website" />
                    <div>
                        <label htmlFor="contact-name" className="block text-sm text-gray-400 mb-2">Name</label>
                        <input type="text" id="contact-name" name="name" required maxLength={100} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors" placeholder="Your Name" />
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="block text-sm text-gray-400 mb-2">Email</label>
                        <input type="email" id="contact-email" name="email" required maxLength={254} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors" placeholder="your@email.com" />
                    </div>
                    <div>
                        <label htmlFor="contact-message" className="block text-sm text-gray-400 mb-2">Message</label>
                        <textarea rows="4" id="contact-message" name="message" required maxLength={5000} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors" placeholder="Say hello..."></textarea>
                    </div>
                    <button type="submit" disabled={status === 'sending'} className="disabled:opacity-60 w-full bg-gradient-to-r from-neon-blue to-neon-purple text-black font-bold py-4 rounded-lg hover:opacity-90 transition-opacity flex justify-center items-center gap-2">
                        {status === 'sending' ? 'Sending…' : 'Send Message'} <Send size={18} />
                    </button>
                    <div role="status" className="text-sm empty:hidden">
                        {status === 'sent' && 'Message sent. Thank you!'}
                        {status === 'limited' && 'Please wait a minute before trying again.'}
                        {status === 'invalid' && 'Check your name, email address and message.'}
                        {status === 'error' && (
                            <span>Delivery could not be confirmed. <a className="underline text-neon-blue" href="mailto:rajarajendraprasad123@gmail.com">Email me directly</a>.</span>
                        )}
                    </div>
                </Motion.form>
            </div>
        </section>
    );
};

export default Contact;
