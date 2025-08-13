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
    deleteItem(value) {}
}
