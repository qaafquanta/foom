
import Navbar from '@/components/navbar'
import Image from 'next/image'

export default function Aboutus(){
    return (
        <main className="bg-white w-full h-screen flex flex-col text-black font-noto">
            <section
            className="bg-[#141414] flex flex-col px-10 py-30 lg:px-20 lg:py-50 h-fit w-full gap-15 text-white"
            >
                <p className="text-5xl">Foom Company History</p>
                <p className="text-base/7">FOOM berdiri dengan visi menghadirkan pengalaman vape yang lebih aman, modern, dan menyenangkan bagi para pengguna dewasa di Indonesia. Sejak pertama kali diperkenalkan, FOOM menjadi pionir dalam menggabungkan teknologi inovatif dengan citarasa premium. Dimulai dari tim kecil yang bersemangat pada tahun 2019, FOOM terus berkembang hingga kini dipercaya sebagai salah satu brand vape terkemuka.</p>
            </section>
            <div id="company-history2" className="flex flex-col lg:flex-row px-10 lg:px-20 py-30 gap-20 w-full justify-between h-fit bg-gray-100">
                    <div className="lg:w-2/7 flex flex-col justify-center items-center lg:items-end gap-5">
                      <Image src="foom.svg" height={80} width={180} alt="logo foom" className="" />
                      <p className="font-medium text-xl">PT Foom Lab Global</p>
                    </div>
                    <div className="text-md/9 lg:w-5/7 text-justify lg:text-start gap-7 flex flex-col">
                        <div className="flex gap-5 lg:gap-10 lg:items-center">
                            <span className="font-medium text-2xl lg:text-3xl text-black/40">2019</span><p>FOOM didirikan oleh PT Foom Lab Global</p>
                        </div>
                        <div className="flex gap-5 lg:gap-10 lg:items-center">
                            <span className="font-medium text-2xl lg:text-3xl text-black/40">2020</span><p>Mulai memperkuat penjualan lewat ritel modern, termasuk Alfamart, dan memperluas distribusi ke toko authorized, toko vape, serta platform e-commerce.</p>
                        </div>
                        <div className="flex gap-5 lg:gap-10 lg:items-center">
                            <span className="font-medium text-2xl lg:text-3xl text-black/40">2021</span><p>Produk FOOM mulai tersedia di hampir semua gerai Alfamart di wilayah JABOTABEK; kemudian diperluas ke kota-kota besar seperti Surabaya, Makassar, Medan, Bandung, Bali</p>
                        </div>
                        <div className="flex gap-5 lg:gap-10 lg:items-center">
                            <span className="font-medium text-2xl lg:text-3xl text-black/40">2024</span><p>Terjadi kontroversi hukum: FOOM menggugat mantan karyawan (Sulfa Sopiani) karena dianggap melanggar perjanjian larangan bersaing dan pengungkapan informasi rahasia. suara.com</p>
                        </div>
                        
                </div>
            </div>
            <div
            className="bg-[#141414] flex flex-col px-10 lg:px-50 py-35 h-fit w-full gap-15 text-white"
            >
                <p className="text-5xl">Culture</p>
                <div className="flex gap-5 items-center">
                    <p className="font-light text-white rounded-lg bg-white/10 px-5 py-2">Creativity</p>
                    <p className="text-justify">Kami mendorong ide-ide baru dan cara berpikir segar untuk menciptakan pengalaman vaping yang lebih baik.</p>
                </div>
                <div className="flex gap-5 items-center">
                    <p className="font-light text-white rounded-lg bg-white/10 px-5 py-2">Responsibility</p>
                    <p className="text-justify">Kami berinovasi dengan kesadaran penuh akan keselamatan dan dampak terhadap pengguna.</p>
                </div>
                <div className="flex gap-5 items-center">
                    <p className="font-light text-white rounded-lg bg-white/10 px-5 py-2">Community</p>
                    <p className="text-justify">Kami percaya bahwa kolaborasi dan saling mendukung adalah kunci keberhasilan.</p>
                </div>
            </div>
        </main>
        
    )
}