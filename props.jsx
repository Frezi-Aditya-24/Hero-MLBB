// import F from '../src/assets/img/Fredrinn.jpg';
// import Karakter from 'looping.jsx'
function Gambar(props) {
    return(
        <>
         
        <img src={props.src} style={{width: '130px'}} className="mt-4 mb-2"></img>
        
        </>
    )
}

function Karakter() {
    const Skin = [
        '../src/assets/img/Fredrinn.jpg',
        '../src/assets/img/Franco.jpg',
        '../src/assets/img/Johnson.jpg',
        '../src/assets/img/Moskov.jpg',
        '../src/assets/img/Terizla.jpg',
        '../src/assets/img/Valir.jpg',
    ]
    return(

          <div className="container mt-5">
            <h1 className="text-center text-primary">Skin Hero</h1>
                    <div className="row">

                     {Skin.map((Skin, index)=>(
                     <div className="col-4" key={index}>
                         <div className="">
                           <Gambar src={Skin} />  
                         </div>
         
                    </div>
                     ))};
                     </div>
                 </div>
    )
}

export default Karakter;
// export default Gambar;