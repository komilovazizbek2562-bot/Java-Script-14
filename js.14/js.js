// for(let n=0; n<1;n++){
//      NumberOfSeries = prompt("Nechta seriallar ko'rgansiz?")
//     if (NumberOfSeries) === null,
//  }
  


// seriesDB = {
//     count: NumberOfSeries,
//     series: [],
//     actors: [],
//     genres: [],
// }

// for (let i=0; i<2; i++) {
//     const a = prompt("So'nggi ko'rgan serialingiz?")
//     const b = +prompt("Necha baho berasiz?")

//     if(a !== null && a !== '' && b != null && b !==''){
//         seriesDB.series[a] = b
//     } else{
//         i--
//     }
// }


// for (let h=0; h<2; h++) {
//     const c = prompt('Sizning sevimli aktyoringiz?')

//     if (c !== null && c !== '') {
//         seriesDB.actors[c] = c
//     } else{
//         h--
//     }
// }


// for (let j=0; j<2; j++) {
//     const e = prompt('Sizning sevimli janrigiz?')

//     if (e !== null && e !== ''){
//         seriesDB.genres[e] = e
//     } else{
//         j--
//     }
// }
// console.log(seriesDB);


// if (seriesDB.count < 5){
//     console.log("Siz kam serial ko'rgan ekansiz.");
    
// }else if (seriesDB.count > 5 && seriesDB.count <= 10){
//     console.log("Siz classic tamoshabin ekansiz.");
    
// }else if (seriesDB.count > 10){
//     console.log("Siz serialchi zvezda ekansiz.");
// }


// Function Type >>>
// startApp()

// function startApp() {
//     NumberOfSeries = +prompt("Nechta seriallar ko'rgansiz?", '')

//     while (
//         NumberOfSeries == ''  NumberOfSeries == null  isNaN
//         (NumberOfSeries)
//     ) {
//         NumberOfSeries = +prompt("Nechta seriallar ko'rgansiz?", '')
//     }
// }

// seriesDB = {
//     count: NumberOfSeries,
//     series: [],
//     actors: [],
//     genres: [],
//     privat: false
// }

// setFavSeries()
// countingSeries()
// writeGenres()

// showDB(seriesDB.privat)

// function setFavSeries() {
//     for (let i=0; i<2; i++) {
//     const a = prompt("So'nggi ko'rgan serialingiz?")
//     const b = +prompt("Necha baho berasiz?")

//     if(a !== null && a !== '' && b != null && b !==''){
//         seriesDB.series[a] = b
//     } else{
//         i--
//     }
// }
// }

// function setFavActors(){
//     for (let h=0; h<2; h++) {
//         const c = prompt('Sizning sevimli aktyoringiz?')

//         if (c !== null && c !== '') {
//             seriesDB.actors[c] = c
//         } else{
//             h--
//         }
//     }

// }

// function setFavGenres(){    
//     for (let j=0; j<2; j++) {
//         const e = prompt('Sizning sevimli janrigiz?')

//         if (e !== null && e !== ''){
//             seriesDB.genres[e] = e
//         } else{
//             j--
//         }
//     }
    
// }


// function countingSeries(){
//     if (seriesDB.count < 5){
//         console.log("Siz kam serial ko'rgan ekansiz.");
    
//     }else if (seriesDB.count > 5 && seriesDB.count <= 10){
//         console.log("Siz classic tamoshabin ekansiz.");
    
//     }else if (seriesDB.count > 10){
//         console.log("Siz serialchi zvezda ekansiz.");
// }
// }

// function writeGenres(){

// }

// // function showDB(isPrivate){
// //     if (!isPrivate){
// //         console.log(seriesDB);
// //     } else{
// //         console.log("Ma'lumot privatlangan.");
        
// //     }
// // // }

// // function writeGenres(){
// //     for(let m=1; m<3; m++){
// //         const genre = prompt("Yaxshi ko'rgan janringiz?");
// //         if (genre !== null && genre !== '') {
// //             seriesDB.genres[genre] = genre
// //         } else{
// //             m--
// //         }
// //     }
// // }
// // // writeGenres()


// for(let n=0; n<1;n++){
//      NumberOfSeries = prompt("Nechta seriallar ko'rgansiz?")
//     if (NumberOfSeries) === null,
//  }
  


// seriesDB = {
//     count: NumberOfSeries,
//     series: [],
//     actors: [],
//     genres: [],
// }

// for (let i=0; i<2; i++) {
//     const a = prompt("So'nggi ko'rgan serialingiz?")
//     const b = +prompt("Necha baho berasiz?")

//     if(a !== null && a !== '' && b != null && b !==''){
//         seriesDB.series[a] = b
//     } else{
//         i--
//     }
// }


// for (let h=0; h<2; h++) {
//     const c = prompt('Sizning sevimli aktyoringiz?')

//     if (c !== null && c !== '') {
//         seriesDB.actors[c] = c
//     } else{
//         h--
//     }
// }


// for (let j=0; j<2; j++) {
//     const e = prompt('Sizning sevimli janrigiz?')

//     if (e !== null && e !== ''){
//         seriesDB.genres[e] = e
//     } else{
//         j--
//     }
// }
// console.log(seriesDB);


// if (seriesDB.count < 5){
//     console.log("Siz kam serial ko'rgan ekansiz.");
    
// }else if (seriesDB.count > 5 && seriesDB.count <= 10){
//     console.log("Siz classic tamoshabin ekansiz.");
    
// }else if (seriesDB.count > 10){
//     console.log("Siz serialchi zvezda ekansiz.");
// }



const seriesDB = {
    count: 0,
    series: [],
    actors: [],
    genres: [],
    privat: true,

    start: function() {
        seriesDB.count = +prompt("Nechta serial ko'rgansiz?")

            for(let n=0; n<1;n++){
            
            if (seriesDB.count !== null, seriesDB.count !== ''){  
           } else{
               n--
            }
        }
    },

    setFavouriteSeries: function() {
    for (let i=0; i<2; i++) {
    const a = prompt("So'nggi ko'rgan serialingiz?")
    const b = +prompt("Necha baho berasiz?")

    if(a !== null && a !== '' && b != null && b !==''){
        seriesDB.series[a] = b
    } else{
        i--
    }
}
    },

    seriesCounting: function() {
            if (seriesDB.count < 5){
            console.log("Siz kam serial ko'rgan ekansiz.");
    
            }else if (seriesDB.count > 5 && seriesDB.count <= 10){
            console.log("Siz classic tamoshabin ekansiz.");
    
            }else if (seriesDB.count > 10){
            console.log("Siz serialchi zvezda ekansiz.");
        }
    },

    visibleDB: function() {
        if (seriesDB.privat === true) {
            seriesDB.privat = false
        } else{
            seriesDB.privat = true
        }
    },

    
}