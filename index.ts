import * as pulumi from "@pulumi/pulumi";
import * as local from "@pulumi/local";
import * as aws from "@pulumi/aws"

const thing = import.meta;

const localFile = new local.File("localFile", {
  filename: "file.txt",
  content: "Hello, World!",
});


const ami = await aws.ec2.getAmi({
    mostRecent: true,
    filters: [{
        name: "name",
        values: ["amzn2-ami-hvm-*"],
    }],
    owners: ["amazon"]
})