import {expect, test} from "@playwright/test"
import path from "path"
import fs from "fs"
test.only("filedownloadpopup",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("hi ,i want to download a file")
    //change the name of the file 
    await page.locator("#fileName").fill("amruta.txt")
   let [downloadfile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
     console.log(await downloadfile.path())//temp location
     console.log(downloadfile.suggestedFilename())//filename in site 

  //in project 
  let downloadfolder="C:/Users/Qsp/Desktop/7-9pm/downloadfolder"

 //in local system
 //let downloadfolder="C:/Users/Qsp/Desktop/download"
   let filename=downloadfile.suggestedFilename()
   downloadfile.saveAs(path.join(downloadfolder,filename))

//to read data inside the file 
let file= path.join(downloadfolder,filename)
let data=fs.readFileSync(file,'utf-8')
await expect(data).toContain("hi ,i want to download a file")
})  