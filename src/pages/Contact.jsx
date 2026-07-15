import React from 'react'
import Footer from '../components/Layouts/Footer'
const Contact = () => {
  return (
    <main className='min-h-screen text-slate-900'>
      <section className='relative overflow-hidden pb-20 pt-24'>
        <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
          <div className='grid gap-10 lg:grid-cols-[0.9fr_0.7fr] items-center'>
            <div className='space-y-6'>
              <p className='inline-flex rounded-full bg-white/15 px-4 py-2 text-xs uppercase tracking-[0.28em] text-black'>Contact ResinArt</p>
              <h1 className='text-4xl font-semibold sm:text-5xl lg:text-6xl text-black'>Let’s bring your resin project to life.</h1>
              <p className='max-w-2xl text-base sm:text-lg leading-8 text-black'>Whether you have a question about custom orders, shipping, wholesale, or product care, our team is here to help. Reach out and we’ll respond within one business day.</p>
              <div className='grid gap-4 sm:grid-cols-2'>
                <div className='rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl shadow-slate-950/10'>
                  <p className='text-sm uppercase tracking-[0.35em] text-black mb-3'>Customer Support</p>
                  <p className='font-semibold text-xl'>support@resinart.com</p>
                  <p className='mt-3 text-sm text-black'>Fast answers for order, product, and shipment questions.</p>
                </div>
                <div className='rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl shadow-slate-950/10'>
                  <p className='text-sm uppercase tracking-[0.35em] text-cyan-200/95 mb-3'>Studio Hours</p>
                  <p className='font-semibold text-xl'>Mon - Fri / 9am - 6pm</p>
                  <p className='mt-3 text-sm text-black'>Available for consultations and custom design requests.</p>
                </div>
              </div>
            </div>
            <div className='rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl shadow-slate-950/10 backdrop-blur-xl'>
              <div className='space-y-3'>
                <p className='text-sm uppercase tracking-[0.35em] text-black'>Need quick help?</p>
                <h2 className='text-3xl font-semibold teblack'>Book a consultation with our team.</h2>
                <p className='text-sm leading-6 text-black'>Tell us about your project and we’ll recommend the best resin finish for your space.</p>
              </div>
              <div className='mt-8 grid gap-4 sm:grid-cols-2'>
                <div className='rounded-3xl bg-white/10 p-5'>
                  <p className='text-sm uppercase tracking-[0.35em] text-black mb-2'>Phone</p>
                  <p className='font-semibold text-black'>+92 3368222900</p>
                </div>
                <div className='rounded-3xl bg-white/10 p-5'>
                  <p className='text-sm uppercase tracking-[0.35em] text-whiblack mb-2'>Visit</p>
                  <p className='font-semibold text-black'>City Hangu,ToghSarai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 bg-transparent'>
        <div className='grid gap-12 lg:grid-cols-[0.95fr_0.8fr]'>
          <div className='space-y-8'>
            <div className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-300/20'>
              <p className='text-sm uppercase tracking-[0.35em] text-red-500 mb-4'>Send a message</p>
              <h2 className='text-3xl font-semibold text-black'>Ready to start your custom resin piece?</h2>
              <p className='text-slate-600 leading-7'>Fill out the form and we’ll follow up with a personalized quote, timeline, and material suggestions.</p>
            </div>
            <div className='grid gap-6 sm:grid-cols-2'>
              <article className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition'>
                <h3 className='text-xl font-semibold mb-3'>Custom orders</h3>
                <p className='text-slate-700 leading-7'>Ask about one-of-a-kind resin art, furniture accents, or décor pieces tailored to your space.</p>
              </article>
              <article className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition'>
                <h3 className='text-xl font-semibold mb-3'>Wholesale inquiries</h3>
                <p className='text-slate-700 leading-7'>Partner with us for retail collections, event gifts, or branded custom projects.</p>
              </article>
              <article className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition'>
                <h3 className='text-xl font-semibold mb-3'>Care advice</h3>
                <p className='text-slate-700 leading-7'>Get expert tips on preserving shine, avoiding scratches, and maintaining resin finishes.</p>
              </article>
              <article className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition'>
                <h3 className='text-xl font-semibold mb-3'>Shipping support</h3>
                <p className='text-slate-700 leading-7'>Questions about tracking, packaging, or delivery timelines? We’ve got you covered.</p>
              </article>
            </div>
          </div>

          <form className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-300/20'>
            <div className='grid gap-6'>
              <div>
                <label htmlFor='name' className='mb-2 block text-sm font-semibold text-slate-700'>Full name</label>
                <input id='name' name='name' type='text' placeholder='Your name' className='w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100' />
              </div>
              <div>
                <label htmlFor='email' className='mb-2 block text-sm font-semibold text-slate-700'>Email address</label>
                <input id='email' name='email' type='email' placeholder='you@example.com' className='w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100' />
              </div>
              <div>
                <label htmlFor='subject' className='mb-2 block text-sm font-semibold text-slate-700'>Subject</label>
                <input id='subject' name='subject' type='text' placeholder='Order inquiry, custom design, etc.' className='w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100' />
              </div>
              <div>
                <label htmlFor='message' className='mb-2 block text-sm font-semibold text-slate-700'>Message</label>
                <textarea id='message' name='message' rows='6' placeholder='Tell us more about your project' className='w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'></textarea>
              </div>
              <button type='submit' className='inline-flex w-full items-center justify-center rounded-full bg-cyan-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-cyan-700'>Send message</button>
            </div>
          </form>
        </div>
      </section>
      <Footer/>
    </main>
  )
}

export default Contact
