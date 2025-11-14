import React,{useState} from 'react'

const About = () => {
  const[image,setImg]=useState('https://5.imimg.com/data5/SELLER/Default/2022/7/IF/MA/DG/82576150/doremon-wall-covering-1000x1000.jpeg');  
    
    return (
    <div style={{textAlign:'center'}} >
     < img src={image} alt="Doremon" height='400px' width='400px' onMouseEnter={()=>setImg('https://m.media-amazon.com/images/I/71-H2PEBaBL._SL1024_.jpg')} />
</div>



)
}

export default About