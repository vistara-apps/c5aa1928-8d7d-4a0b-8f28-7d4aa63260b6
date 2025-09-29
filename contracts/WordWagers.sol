// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract WordWagers {
    struct Prediction {
        uint256 id;
        string title;
        string description;
        address creator;
        uint256 startTime;
        uint256 endTime;
        uint256 entryFee;
        uint256 totalWagered;
        mapping(address => Wager) wagers;
        address[] wagerAddresses;
        int8 outcome; // -1: negative, 0: neutral, 1: positive, 2: unresolved
        bool resolved;
    }

    struct Wager {
        uint256 amount;
        int8 prediction; // -1: negative, 0: neutral, 1: positive
        bool claimed;
    }

    mapping(uint256 => Prediction) public predictions;
    uint256 public predictionCount;

    event PredictionCreated(uint256 indexed predictionId, address indexed creator, string title);
    event WagerPlaced(uint256 indexed predictionId, address indexed wagerer, uint256 amount, int8 prediction);
    event PredictionResolved(uint256 indexed predictionId, int8 outcome);
    event WagerClaimed(uint256 indexed predictionId, address indexed wagerer, uint256 amount);

    function createPrediction(
        string memory _title,
        string memory _description,
        uint256 _endTime,
        uint256 _entryFee
    ) external returns (uint256) {
        require(_endTime > block.timestamp, "End time must be in the future");
        require(_entryFee > 0, "Entry fee must be greater than 0");

        predictionCount++;
        Prediction storage prediction = predictions[predictionCount];
        prediction.id = predictionCount;
        prediction.title = _title;
        prediction.description = _description;
        prediction.creator = msg.sender;
        prediction.startTime = block.timestamp;
        prediction.endTime = _endTime;
        prediction.entryFee = _entryFee;
        prediction.outcome = 2; // unresolved
        prediction.resolved = false;

        emit PredictionCreated(predictionCount, msg.sender, _title);
        return predictionCount;
    }

    function placeWager(uint256 _predictionId, int8 _prediction) external payable {
        Prediction storage prediction = predictions[_predictionId];
        require(prediction.id != 0, "Prediction does not exist");
        require(!prediction.resolved, "Prediction already resolved");
        require(block.timestamp < prediction.endTime, "Prediction has ended");
        require(msg.value >= prediction.entryFee, "Insufficient entry fee");
        require(_prediction >= -1 && _prediction <= 1, "Invalid prediction");

        // Check if user already wagered
        require(prediction.wagers[msg.sender].amount == 0, "Already wagered on this prediction");

        prediction.wagers[msg.sender] = Wager({
            amount: msg.value,
            prediction: _prediction,
            claimed: false
        });

        prediction.wagerAddresses.push(msg.sender);
        prediction.totalWagered += msg.value;

        emit WagerPlaced(_predictionId, msg.sender, msg.value, _prediction);
    }

    function resolvePrediction(uint256 _predictionId, int8 _outcome) external {
        Prediction storage prediction = predictions[_predictionId];
        require(prediction.id != 0, "Prediction does not exist");
        require(msg.sender == prediction.creator, "Only creator can resolve");
        require(!prediction.resolved, "Already resolved");
        require(block.timestamp >= prediction.endTime, "Prediction not ended yet");
        require(_outcome >= -1 && _outcome <= 1, "Invalid outcome");

        prediction.outcome = _outcome;
        prediction.resolved = true;

        emit PredictionResolved(_predictionId, _outcome);
    }

    function claimWinnings(uint256 _predictionId) external {
        Prediction storage prediction = predictions[_predictionId];
        require(prediction.id != 0, "Prediction does not exist");
        require(prediction.resolved, "Prediction not resolved");

        Wager storage wager = prediction.wagers[msg.sender];
        require(wager.amount > 0, "No wager found");
        require(!wager.claimed, "Already claimed");
        require(wager.prediction == prediction.outcome, "Incorrect prediction");

        wager.claimed = true;

        // Calculate winnings (simplified: winner takes all pool)
        uint256 winnings = prediction.totalWagered;
        (bool success, ) = payable(msg.sender).call{value: winnings}("");
        require(success, "Transfer failed");

        emit WagerClaimed(_predictionId, msg.sender, winnings);
    }

    function getPrediction(uint256 _predictionId) external view returns (
        uint256 id,
        string memory title,
        string memory description,
        address creator,
        uint256 startTime,
        uint256 endTime,
        uint256 entryFee,
        uint256 totalWagered,
        int8 outcome,
        bool resolved
    ) {
        Prediction storage prediction = predictions[_predictionId];
        return (
            prediction.id,
            prediction.title,
            prediction.description,
            prediction.creator,
            prediction.startTime,
            prediction.endTime,
            prediction.entryFee,
            prediction.totalWagered,
            prediction.outcome,
            prediction.resolved
        );
    }

    function getWager(uint256 _predictionId, address _wagerer) external view returns (
        uint256 amount,
        int8 prediction,
        bool claimed
    ) {
        Wager storage wager = predictions[_predictionId].wagers[_wagerer];
        return (wager.amount, wager.prediction, wager.claimed);
    }
}

