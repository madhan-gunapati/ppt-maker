import PptxGenJS from "pptxgenjs";

let ppt = new PptxGenJS();
let slide = ppt.addSlide();

slide.addText("Hello, There!!"  , {x:1, y:1, fontSize:24, color:"363636"})

ppt.writeFile({fileName:"Sample_presentation.pptx"}).then(()=>{
    console.log('presentation created successfully')
})  