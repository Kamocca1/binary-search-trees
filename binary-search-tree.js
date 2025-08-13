class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

export default class Tree {
    constructor(array) {
        this.array = array;
        this.root = this.buildTree(array);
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
    levelOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("A callback function is required");
        }
        if (this.root === null) {
            console.error("No root present");
            return;
        }
        const queue = [];
        const traverse = (queue) => {
            if (queue.length === 0) return;
            const node = queue.shift();
            if (node) {
                callback(node);
                if (node.left) queue.push(node.left);
                if (node.right) queue.push(node.right);
            }
            traverse(queue);
        };
        queue.push(this.root);
        traverse(queue);
    }
    inOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("A callback function is required");
        }
        if (this.root === null) {
            console.error("No root present");
            return;
        }
        const traverse = (node) => {
            if (node === null) return;
            traverse(node.left);
            callback(node);
            traverse(node.right);
        };
        traverse(this.root);
    }
    preOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("A callback function is required");
        }
        if (this.root === null) {
            console.error("No root present");
            return;
        }
        const traverse = (node) => {
            if (node === null) return;
            callback(node);
            traverse(node.left);
            traverse(node.right);
        };
        traverse(this.root);
    }
    postOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("A callback function is required");
        }
        if (this.root === null) {
            console.error("No root present");
            return;
        }
        const traverse = (node) => {
            if (node === null) return;
            traverse(node.left);
            traverse(node.right);
            callback(node);
        };
        traverse(this.root);
    }
    height(value) {
        const node = this.find(value);
        if (node === null) return null;
        function nodeHeight(n) {
            if (n === null) return -1;
            const leftHeight = nodeHeight(n.left);
            const rightHeight = nodeHeight(n.right);
            return 1 + Math.max(leftHeight, rightHeight);
        }
        return nodeHeight(node);
    }
    depth(value) {
        let current = this.root;
        let depth = 0;
        while (current !== null) {
            if (current.data === value) {
                return depth;
            } else if (value < current.data) {
                current = current.left;
            } else {
                current = current.right;
            }
            depth++;
        }
        return null;
    }
    isBalanced(root = this.root) {
        const check = (node) => {
            if (node === null) return { balanced: true, height: -1 };
            const left = check(node.left);
            if (!left.balanced) return { balanced: false };
            const right = check(node.right);
            if (!right.balanced) return { balanced: false };
            const balanced = Math.abs(left.height - right.height) <= 1;
            const height = 1 + Math.max(left.height, right.height);
            return { balanced, height };
        };
        return check(root).balanced;
    }
    rebalance() {
        // Helper to do in-order traversal and collect nodes' data
        const inOrder = (node, arr = []) => {
            if (node === null) return arr;
            inOrder(node.left, arr);
            arr.push(node.data);
            inOrder(node.right, arr);
            return arr;
        };
        const sortedValues = inOrder(this.root);
        this.root = this.buildTree(sortedValues, 0, sortedValues.length - 1);
    }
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
