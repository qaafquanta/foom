
import Navbar from '@/components/navbar'
import Image from 'next/image'

export default function Aboutus(){
    return (
        <main className="bg-white w-full h-screen flex flex-col text-black font-noto">
            <div
            className="bg-[#141414] flex flex-col px-20 py-50 h-fit w-full gap-15 text-white"
            >
                <p className="text-5xl">Foom Company History</p>
                <p className="text-base/7">FOOM berdiri dengan visi menghadirkan pengalaman vape yang lebih aman, modern, dan menyenangkan bagi para pengguna dewasa di Indonesia. Sejak pertama kali diperkenalkan, FOOM menjadi pionir dalam menggabungkan teknologi inovatif dengan citarasa premium. Dimulai dari tim kecil yang bersemangat pada tahun 2019, FOOM terus berkembang hingga kini dipercaya sebagai salah satu brand vape terkemuka.</p>
            </div>
            <div id="company-history2" className="flex flex-row px-20 py-30 gap-20 w-full justify-between h-fit bg-gray-100">
                    <div className="w-2/7 flex flex-col justify-center items-end gap-5">
                      <Image src="foom.svg" height={80} width={180} alt="logo foom" className="" />
                      <p className="font-medium text-xl">PT Foom Lab Global</p>
                    </div>
                    <div className="text-md/9 w-5/7 gap-7 flex flex-col">
                        <div className="flex gap-10 items-center">
                            <span className="font-medium text-3xl text-black/40">2019</span><p>FOOM didirikan oleh PT Foom Lab Global</p>
                        </div>
                        <div className="flex gap-10 items-center">
                            <span className="font-medium text-3xl text-black/40">2020</span><p>Mulai memperkuat penjualan lewat ritel modern, termasuk Alfamart, dan memperluas distribusi ke toko authorized, toko vape, serta platform e-commerce.</p>
                        </div>
                        <div className="flex gap-10 items-center">
                            <span className="font-medium text-3xl text-black/40">2021</span><p>Produk FOOM mulai tersedia di hampir semua gerai Alfamart di wilayah JABOTABEK; kemudian diperluas ke kota-kota besar seperti Surabaya, Makassar, Medan, Bandung, Bali</p>
                        </div>
                        <div className="flex gap-10 items-center">
                            <span className="font-medium text-3xl text-black/40">2024</span><p>Terjadi kontroversi hukum: FOOM menggugat mantan karyawan (Sulfa Sopiani) karena dianggap melanggar perjanjian larangan bersaing dan pengungkapan informasi rahasia. suara.com</p>
                        </div>
                        
                    </div>
                  </div>
        </main>
        
    )
}