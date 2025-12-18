import fs from 'node:fs';



try {
 
  let urlArray = createUrlArray(fs.readFileSync('url.txt', 'utf8'));
  createJSON(urlArray);

} catch (err) {
  console.error(err);
}


function createUrlArray(data) {
 console.log(data);
  const urlArray = data.split('\n');
  console.log("text entries: "+urlArray.length);
  
  return urlArray;
}

function createJSON(urlArray) {

  let myURLS={images:[]};

  const jsonArray = urlArray.map(url => {

    if (url.includes('fullscreen')){

      let myURLstring=url.replace('\r','');
    let myImageData={
      img: myURLstring,
      thumb: myURLstring.replace('fullscreen', 'thmb')
      };

      myURLS.images.push(myImageData);
      }

    });

    console.log('image sets: '+  myURLS.images.length);
    

  saveUrlsToFile(JSON.stringify(myURLS,null,2 ));
}
 

    


function saveUrlsToFile(text) {


fs.writeFile('urls.json', text, err => {
  if (err) {
    console.error(err);
  } else {
    console.log('file written successfully');
  }
});

}
