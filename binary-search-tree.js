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
    // buildTree(array, start, end) {
    //     if (start > end) return;
    //     let mid = start + Math.floor((end - start) / 2);
    //     let root = new Node(array[mid]);
    //     root.left = this.buildTree(array, start, mid - 1);
    //     root.right = this.buildTree(array, mid + 1, end);
    //     return root;
    // }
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
    insert(value) {
        let root = this.buildTree(this.array);
        if (root === null) return new Node(value);
        if (root.data === value) return root;

        // if (root.data > value) {
        //     root.left = insert(root.left, value);
        // } else if (root.data < value) {
        //     root.right = insert(root.right, value);
        // }

        if (root.data > value) {
            // go to left child node and try insert again
            root.left;
        } else if (root.data < value) {
            // go to right child node and try insert again
        }

        return root;
    }
    deleteItem(value) {}
}
