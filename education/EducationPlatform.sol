// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint32} from "@fhevm/solidity/lib/FHE.sol";

contract EducationPlatform is ZamaEthereumConfig {
    using FHE for euint32;
    struct Course {
        address instructor;
        string name;
        bool active;
    }

    struct Grade {
        address student;
        uint256 courseId;
        euint32 score;
        uint256 timestamp;
    }

    mapping(uint256 => Course) public courses;
    mapping(address => Grade[]) public studentGrades;
    uint256 public courseCounter;

    event CourseCreated(uint256 indexed courseId, address indexed instructor);
    event GradeAssigned(address indexed student, uint256 indexed courseId);

    function createCourse(string memory name) external returns (uint256 courseId) {
        courseId = courseCounter++;
        courses[courseId] = Course({
            instructor: msg.sender,
            name: name,
            active: true
        });
        emit CourseCreated(courseId, msg.sender);
    }

    function assignGrade(
        address student,
        uint256 courseId,
        euint32 encryptedScore
    ) external {
        require(courses[courseId].instructor == msg.sender, "Not instructor");
        studentGrades[student].push(Grade({
            student: student,
            courseId: courseId,
            score: encryptedScore,
            timestamp: block.timestamp
        }));
        emit GradeAssigned(student, courseId);
    }
}


