import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="w-full h-auto">
      <nav className="fixed z-50 px-5 w-full select-none lg:top-5 lg:px-0">
          <div className="px-2.5 mx-auto mt-5 max-w-2xl rounded-full shadow-lg backdrop-blur-sm bg-black/90">
              <div className="flex justify-between items-center h-14">
                  
                  <a href="#_" className="flex items-center pl-3.5">
                      <span className="text-base font-bold text-white">FILESTASH</span>
                  </a>

                  
                  <input type="checkbox" id="menu-toggle" className="hidden peer" />

                  
                  <nav className="hidden absolute top-0 left-0 flex-col items-start p-6 space-y-5 w-full text-base rounded-3xl opacity-100 duration-300 ease-out translate-y-16 peer-checked:starting:opacity-0 peer-checked:starting:translate-y-14 bg-black/90 peer-checked:flex md:relative md:flex md:w-auto md:translate-y-0 md:flex-row md:items-center md:space-x-8 md:space-y-0 md:rounded-none md:bg-transparent md:p-0 md:text-sm">
                      <a href="#" className="text-stone-300 hover:text-stone-100">Home</a>
                      <a href="#" className="text-stone-300 hover:text-stone-100">About</a>
                      <a href="#" className="text-stone-300 hover:text-stone-100">Support</a>
                      <a href="#" className="text-stone-300 hover:text-stone-100">Download</a>
                  </nav>

                  <div id="mobile-menu" className="hidden">Show Me</div>

                  
                  <label htmlFor="menu-toggle" className="ml-auto mr-2 cursor-pointer rounded-full p-2 hover:bg-white/10 md:hidden [&>.close-icon]:hidden peer-checked:[&>.close-icon]:block peer-checked:[&>.menu-icon]:hidden">
                      
                      <svg className="w-6 h-6 text-white menu-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" stroke-width="1.5" d="M3.75 9h16.5M3.75 15h16.5" />
                      </svg>
                      
                      <svg className="w-6 h-6 text-white close-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                      </svg>

                  </label>

                  
                  <button className="px-6 py-2 text-sm font-medium text-gray-900 bg-white rounded-full border border-gray-300 transition-colors cursor-pointer hover:bg-gray-50">
                      <Link href="/dashboard">Sign In</Link>
                  </button>
              </div>
          </div>
      </nav>

      <main className="lg:px-5">
          
          <div className="overflow-hidden px-5 pt-32 mx-auto max-w-7xl lg:rounded-4xl lg:mt-5 lg:px-0" style={{ background: 'linear-gradient(165deg, #f2f2f2 30%, #f9d8ad 40%, #f1a9d3 60%, #f0d1fc 70%, #fbd2e2 80%, #e3f1fd 100%)' }}>
              <div className="mb-12 text-left md:text-center">
                  
                  <p className="inline-block px-3 py-1.5 mx-auto mb-4 text-sm font-semibold tracking-wide text-gray-600 uppercase rounded-full bg-white/60">Secure File Storage</p>

                  
                  <h1 className="mx-auto mb-6 max-w-4xl text-3xl font-normal tracking-tight leading-tight text-gray-900 text-balance sm:text-4xl md:text-5xl lg:text-6xl">Keep your important files, stash safely away !</h1>

                  
                  <p className="mx-auto mb-8 text-lg leading-relaxed text-gray-600 md:max-w-lg md:text-xl">Bridge the gap between support and service with conversations that build loyalty from day one.</p>

                  
                  <button className="px-8 py-3 w-full font-semibold text-gray-900 bg-white rounded-full border border-gray-300 shadow-sm transition-colors cursor-pointer hover:bg-gray-50 sm:w-auto">Get Started</button>
              </div>

              
              <div className="relative mx-auto max-w-5xl">
                  <div className="flex justify-center items-center p-2 pb-0 rounded-t-2xl border shadow-2xl border-white/70 bg-white/20">
                      <div className="overflow-hidden text-center rounded-t-xl">
                          <img src="https://cdn.devdojo.com/images/june2025/chat-app.jpeg" />
                      </div>
                  </div>
              </div>
          </div>
      </main>

     
      <div className="px-4 py-6 mx-auto w-full max-w-7xl sm:px-6 sm:py-8 md:py-12 lg:px-8">
          <div className="flex justify-center items-center space-x-8 w-full opacity-40 md:space-x-12">
             
              <div className="w-auto h-8 translate-y-2 sm:h-10">
                  <img src="https://cdn.devdojo.com/assets/logo-svgs/amazon.svg" className="w-auto h-full" alt="Amazon Logo" />
              </div>
             
              <div className="w-auto h-6 sm:h-8">
                  <img src="https://cdn.devdojo.com/assets/logo-svgs/visa.svg" className="w-auto h-full" alt="Visa Logo" />
              </div>
              
              <div className="w-auto h-8 sm:h-10">
                  <img src="https://cdn.devdojo.com/assets/logo-svgs/coca-cola.svg" className="w-auto h-full" alt="Coca Cola Logo" />
              </div>
              
              <div className="hidden w-auto h-6 sm:block">
                  <img src="https://cdn.devdojo.com/assets/logo-svgs/casio.svg" className="w-auto h-full" alt="Casio Logo" />
              </div>
              
              <div className="hidden w-auto h-5 md:block">
                  <img src="https://cdn.devdojo.com/assets/logo-svgs/honda.svg" className="w-auto h-full" alt="Honda Logo" />
              </div>
              
              <div className="hidden w-auto h-9 lg:block">
                  <img src="https://cdn.devdojo.com/assets/logo-svgs/playstation.svg" className="w-auto h-full" alt="Playstation Logo" />
              </div>
          </div>
      </div>
  </section>
  );
}
