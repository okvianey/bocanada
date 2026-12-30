import Image from "next/image";

export default function ProductPhoto({ product }) {
  const { src,width,height,x,y,w,h } = product.image;
  return <div className={product.category==="cheesecakes"?"product-photo cake-photo":"product-photo"}>
    <div className="photo-crop" style={{aspectRatio:w/h, width: w/h>1 ? "100%" : "auto", height: w/h<=1 ? "100%" : "auto", maxWidth:"100%",maxHeight:"100%"}}>
      <Image src={src} alt={product.name} width={width} height={height} sizes="(max-width: 640px) 50vw, 280px" style={{width:`${width/w*100}%`, height:`${height/h*100}%`, maxWidth:"none",left:`${-x/w*100}%`,top:`${-y/h*100}%`,position:"absolute"}} />
    </div>
  </div>;
}
