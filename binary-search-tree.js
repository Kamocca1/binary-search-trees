class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor(array) {
        this.array = array;
        this.root = buildTree(array);
    }
    buildTree(array) {
        let start = 0;
        let end = array.length - 1;
        if (start > end) return null;
        let mid = start + Math.floor((end - start) / 2);
        let root = new Node(array[mid]);
        let leftSubArray = array.slice(start, mid);
        let rightSubArray = array.slice(mid + 1, end + 1);
        root.left = this.buildTree(leftSubArray);
        root.right = this.buildTree(rightSubArray);
        return root;
    }
    prettyPrint(root, prefix = "", isLeft = true) {
        if (root === null) {
            return;
        }
        if (root.right !== null) {
            prettyPrint(
                root.right,
                `${prefix}${isLeft ? "│   " : "    "}`,
                false
            );
        }
        console.log(`${prefix}${isLeft ? "└── " : "┌── "}${root.data}`);
        if (root.left !== null) {
            prettyPrint(
                root.left,
                `${prefix}${isLeft ? "    " : "│   "}`,
                true
            );
        }
    }
    insert(value, root = this.root) {
        if (root === null) {
            return new Node(value);
        }
        if (root.data === value) {
            console.error("Value already exists in tree");
            return root;
        }
        if (root.data > value) {
            root.left = this.insert(value, root.left);
        } else if (root.data < value) {
            root.right = this.insert(value, root.right);
        }
        return root;
    }
    deleteItem(value, root = this.root) {
        // Base case
        if (root === null) {
            return root;
        }
        // If key to be searched is in a subtree
        if (root.data > value) {
            root.left = delNode(value, root.left);
        } else if (root.data < value) {
            root.right = delNode(value, root.right);
        } else {
            // If root matches with the given key
            // Cases when root has 0 children or
            // only right child
            if (root.left === null) return root.right;
            // When root has only left child
            if (root.right === null) return root.left;
            // When both children are present
            let succ = getSuccessor(root);
            root.data = succ.data;
            root.right = delNode(succ.data, root.right);
        }
        return root;
    }
    find(value, root = this.root) {
        if (root === null) return null;
        if (root.data === value) return root;
        if (root.data > value) {
            return this.find(value, root.left);
        } else {
            return this.find(value, root.right);
        }
    }

    //todo: Write a levelOrderForEach(callback) function that accepts a callback function as its parameter.

    //todo: Write inOrderForEach(callback), preOrderForEach(callback), and postOrderForEach(callback) functions that also accept a callback as a parameter.

    //todo: Write a height(value) function that returns the height of the node containing the given value.

    //todo: Write a depth(value) function that returns the depth of the node containing the given value.

    //todo: Write an isBalanced function that checks if the tree is balanced.

    //todo: Write a rebalance function that rebalances an unbalanced tree.
}

// Note that it is not a generic in-order successor
// function. It mainly works when the right child
// is not empty, which is  the case we need in BST
// delete.
function getSuccessor(curr) {
    curr = curr.right;
    while (curr !== null && curr.left !== null) {
        curr = curr.left;
    }
    return curr;
}
