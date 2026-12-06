# Multi_Page_Website_Deployment
SimpleTech: four-page static website (L&T EduTech, Project Statement 18) (Home, About, Services, Contact) built with HTML and CSS, versioned with Git, hosted on AWS S3.

## Structure
index.html, about.html, services.html, contact.html, css/style.css, js/main.js (contact form logs submissions to the browser console), images/

## Git
git init
git add .
git commit -m "Initial commit: multi-page website"
git branch -M main
git remote add origin https://github.com/<your-username>/Multi_Page_Website_Deployment.git
git push -u origin main

## AWS S3 static hosting
1. S3 > Create bucket (unique name, e.g. simpletech-yourname). Turn OFF "Block all public access" and acknowledge.
2. Upload all files and folders, keeping the structure.
3. Bucket > Properties > Static website hosting > Enable. Index document: index.html. Error document: index.html.
4. Bucket > Permissions > Bucket policy, paste (replace BUCKET_NAME):
{"Version":"2012-10-17","Statement":[{"Sid":"PublicRead","Effect":"Allow","Principal":"*","Action":"s3:GetObject","Resource":"arn:aws:s3:::BUCKET_NAME/*"}]}
5. Open the Bucket website endpoint shown under Static website hosting.

## AWS CLI alternative
aws s3 sync . s3://BUCKET_NAME --exclude ".git/*" --exclude "README.md"
