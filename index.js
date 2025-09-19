const { S3Client,GetObjectCommand,PutObjectCommand} =require("@aws-sdk/client-s3") ;
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
require("dotenv").config();

const s3Client=new S3Client({
    region:"ap-south-1",
    credentials:{
        accessKeyId:process.env.accessKeyId,
        secretAccessKey:process.env.secretAccessKey
    }
});

async function putObjectUrl(filename,contentType){
    const command=new PutObjectCommand({
        Bucket:"nazimawsbucket",
        Key:`uploads/${filename}`,
        ContentType:contentType
    });
    const url=await getSignedUrl(s3Client,command);
    return url;

}

async function getObjectUrl(key){
    const command=new GetObjectCommand({
        Bucket:"nazimawsbucket",
        Key:key
    });
    const url=await getSignedUrl(s3Client,command);
    return url
}
async function init(){
    // const url=await getObjectUrl("wallimg.jpg")
    const url=await putObjectUrl("myImage.jpeg","image/jpeg")
    console.log("here is the image",url);
}

init();
