import React from 'react'
import './style.css'
import side from "../../assests/side.jpg"

const Footer = () =>{
    return (
        <footer className=" footer text-white">
      <div className="container mx-auto px-4 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
  {/* Colonne 1 */}
  <div>
    <h3 className="text-xl font-bold uppercase mb-6 border-l-4 border-white pl-3">Gouvernorat</h3>
    <div className="space-y-2">
      <p>Ariana</p>
      <p>Ben Arous</p>
      <p>Bizerte</p>
      <p>Béja</p>
      <p>Gabès</p>
      <p>Gafsa</p>
    </div>
  </div>

  {/* Colonne 2 */}
  <div>
    <h3 className="text-xl font-bold uppercase mb-6 border-l-4 border-white pl-3">Gouvernorat</h3>
    <div className="space-y-2">
      <p>Jendouba</p>
      <p>Kasserine</p>
      <p>Kairouan</p>
      <p>Kébili</p>
      <p>Le Kef</p>
      <p>Sidi Bouzid</p>
    </div>
  </div>

  {/* Colonne 3 */}
  <div>
    <h3 className="text-xl font-bold uppercase mb-6 border-l-4 border-white pl-3">Gouvernorat</h3>
    <div className="space-y-2">
      <p>Mahdia</p>
      <p>Monastir</p>
      <p>Manouba</p>
      <p>Médenine</p>
      <p>Sousse</p>
      <p>Tunis</p>
    </div>
  </div>

  {/* Colonne 4 */}
  <div>
    <h3 className="text-xl font-bold uppercase mb-6 border-l-4 border-white pl-3">Gouvernorat</h3>
    <div className="space-y-2">
      <p>Nabeul</p>
      <p>Siliana</p>
      <p>Tozeur</p>
      <p>Tataouine</p>
      <p>Zaghouan</p>
      <p>Sfax</p>
    </div>
  </div>
</div>
 

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
            <p className="text-red-100/90">
                © Centre IRM Monastir. Tous Droits Réservés.
            </p>
            <p className="text-red-100/90">
                Conçu Par <a href="#" className="text-white hover:text-red-200">Codex React js</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
    )
}

export default Footer
