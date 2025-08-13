import Tree from "./binary-search-tree.js";

// Helper function to generate an array of random numbers < 100
function randomArray(size = 10) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 100));
    }
    return arr;
}

// 1. Create a binary search tree from an array of random numbers < 100
const randomNumbers = randomArray(15);
console.log("Random array:", randomNumbers);

const tree = new Tree(randomNumbers);

// 2. Confirm that the tree is balanced by calling isBalanced
console.log("Is the tree balanced?", tree.isBalanced());

// 3. Print out all elements in: level-order, pre-order, post-order, and in-order.
console.log("Level-order:");
tree.levelOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPre-order:");
tree.preOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPost-order:");
tree.postOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nIn-order:");
tree.inOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\n");

// 4. Unbalance the tree by adding several numbers > 100.
const unbalancingNumbers = [110, 120, 130, 140, 150];
console.log("Adding numbers to unbalance the tree:", unbalancingNumbers);
unbalancingNumbers.forEach((num) => tree.insert(num));

// 5. Confirm that the tree is unbalanced by calling isBalanced.
console.log("Is the tree balanced after unbalancing?", tree.isBalanced());

// 6. Balance the tree by calling rebalance.
tree.rebalance();

// 7. Confirm that the tree is balanced by calling isBalanced.
console.log("Is the tree balanced after rebalancing?", tree.isBalanced());

// 8. Print out all elements in level, pre, post, and in order.
console.log("Level-order after rebalancing:");
tree.levelOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPre-order after rebalancing:");
tree.preOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nPost-order after rebalancing:");
tree.postOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\nIn-order after rebalancing:");
tree.inOrderForEach((node) => process.stdout.write(node.data + " "));
console.log("\n");
