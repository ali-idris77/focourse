const btn = document.getElementById('btn')

btn.addEventListener('click', ()=>{
    btn.classList.toggle('show')
    ov.classList.toggle('show')
    document.querySelector('.mobl').classList.toggle('show')
})
const ov = document.getElementById('ov')



ov.addEventListener('click', ()=>{
    btn.classList.toggle('show')
    ov.classList.toggle('show')
    document.querySelector('.mobl').classList.toggle('show')
})
const faqs = document.querySelectorAll('.faq')
faqs.forEach(faq => {
    faq.addEventListener('click', (e)=>{
        console.log(e.target)
        let btn = faq.querySelector('i.bx')
        let que = faq.querySelector('.que')
        if(e.target == btn || e.target == que){
           faq.querySelector('.dpdn').classList.toggle('show')
          faq.querySelector('.ans').classList.toggle('show')
        }
    })
})


const rvls = document.querySelectorAll('.rvl')

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.isIntersecting){
            entry.target.classList.add('show')
        }
    })
},
{})

rvls.forEach(rvl =>{
 observer.observe(rvl)
})



const darkTgl = document.getElementById('drk')
const darkTgl2 = document.getElementById('drk2')

darkTgl.addEventListener('click', (e)=>{
    const dark = localStorage.getItem("state")

    if(!dark){
        localStorage.setItem("state", "dark")
        darkTgl.classList.add("dark")
        document.querySelector('body').classList.add('darkmode')
    }else{
         localStorage.removeItem("state")
        darkTgl.classList.remove("dark")
        document.querySelector('body').classList.remove('darkmode')
    }
})
darkTgl2.addEventListener('click', (e)=>{
    const dark = localStorage.getItem("state")

    if(!dark){
        localStorage.setItem("state", "dark")
        darkTgl2.classList.add("dark")
        document.querySelector('body').classList.add('darkmode')
    }else{
         localStorage.removeItem("state")
        darkTgl2.classList.remove("dark")
        document.querySelector('body').classList.remove('darkmode')
    }
})
document.addEventListener('DOMContentLoaded', ()=>{
  const dark = localStorage.getItem("state")

    if(!dark){
        return
    }else{
        darkTgl.classList.add("dark")
        darkTgl2.classList.add("dark")
        document.querySelector('body').classList.add('darkmode')
}
})


const bsp = document.getElementById('bs-prc')
const psp = document.getElementById('pr-prc')
const tgl = document.querySelector('.tgl')
const swt = document.querySelectorAll('.swtch')
const base = 3
const pro = 7.25
const save = 20
tgl.addEventListener('click', (e)=>{
    swt.forEach(el => el.classList.remove('active'))
    e.target.classList.add('active')
    if(e.target.textContent == 'Weekly'){
        bsp.textContent = `$${base}/wk`
        psp.textContent = `$${pro}/wk`
    }else if(e.target.textContent == 'Monthly'){
        bsp.textContent = `$${base*4}/mnth`
        psp.textContent = `$${pro*4}/mnth`
    }else if(e.target.textContent == 'Yearly'){
        bsp.textContent = `$${Math.round((base*4)*12-((base*4)*12)*0.2)}/yr`
        psp.textContent = `$${Math.round((pro*4)*12-((pro*4)*12)*0.2)}/yr`
    }
})