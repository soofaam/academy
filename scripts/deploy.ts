import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy EducationPlatform
  console.log("\nDeploying EducationPlatform...");
  const EducationPlatform = await ethers.getContractFactory("EducationPlatform");
  const educationPlatform = await EducationPlatform.deploy();
  await educationPlatform.waitForDeployment();
  const educationPlatformAddress = await educationPlatform.getAddress();
  console.log("EducationPlatform deployed to:", educationPlatformAddress);

  // Deploy CourseManager
  console.log("\nDeploying CourseManager...");
  const CourseManager = await ethers.getContractFactory("CourseManager");
  const courseManager = await CourseManager.deploy();
  await courseManager.waitForDeployment();
  const courseManagerAddress = await courseManager.getAddress();
  console.log("CourseManager deployed to:", courseManagerAddress);

  // Deploy GradeTracker
  console.log("\nDeploying GradeTracker...");
  const GradeTracker = await ethers.getContractFactory("GradeTracker");
  const gradeTracker = await GradeTracker.deploy();
  await gradeTracker.waitForDeployment();
  const gradeTrackerAddress = await gradeTracker.getAddress();
  console.log("GradeTracker deployed to:", gradeTrackerAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("EDUCATION_PLATFORM:", educationPlatformAddress);
  console.log("COURSE_MANAGER:", courseManagerAddress);
  console.log("GRADE_TRACKER:", gradeTrackerAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`EDUCATION_PLATFORM_ADDRESS=${educationPlatformAddress}`);
  console.log(`COURSE_MANAGER_ADDRESS=${courseManagerAddress}`);
  console.log(`GRADE_TRACKER_ADDRESS=${gradeTrackerAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });