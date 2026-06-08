const cl = console.log ;

const spinner = document.getElementById("spinner")

function snackbar(msg , icon){
    swal.fire({
        title : msg ,
        icon : icon ,
        timer : 3000
    })
}

function hrcall(){
    // APT CALL

    return new Promise((resolve , reject) =>{
        setTimeout(() => {
            let success = Math.random() > 0.4 ? true : false

            if(success){
                let res = 'Candidate is shotlisted for Interview'
                resolve(res)
            }else{
                let err = 'Looking for a Candidate.'
                reject(err)
            }
        },500);
    })
}

function firstRound(){ 
    return new Promise((resolve , reject) =>{
        setTimeout(() => {
            let success = Math.random() > 0.4 
            if(success){
                let res = 'Candidate is shortlisted for 1st Round.'
                resolve(res)
            }else{
                let err = 'Candidate is Rejected for 1st Round.'
                reject(err)
            }
        },600);
    })
}

function secondRound(){
    // API CALL 
    return new Promise((resolve , reject) =>{
        setTimeout(() => {
            let success = Math.random() > 0.4 
            if(success){
                let res = 'Candidate is shortlisted for 2nd Round.'
                resolve(res)
            }else{
                let err = 'Candidate is Rejected for 2nd Round.'
                reject(err)
            }
        },500);
    })
}

function finalRound(){
    // API CALL
    return new Promise((resolve , reject) =>{
        setTimeout(() => {
        let success = Math.random > .4

        if(success) {
            let res = 'Candidate is Shortlisted.'
            resolve(res)
        }else{
            let err = 'Candidate is Rejected for Final Round.'
            reject(err)
        }
    },400);
    })
    
}


async function init(){
    try{
        let res1 = await hrcall() 
            cl(res1)
                snackbar(res1 , 'success') 

            let res2 = await firstRound()
                cl(res2)
                    snackbar(res2 , 'success')

                let res3 = await secondRound()
                    cl(res3)               
                        snackbar(res3 , 'success') 
                    
                    let res4 = await finalRound()
                        cl(res4)               
                            snackbar(res4 , 'success') 
    }catch(err){
        cl(err)
        snackbar(err , 'error')
    }
}
init()