export function drawPath(nodes) {
    const fileInput = document.getElementById('file-input');
    const canvas = document.getElementById('pathCanvas');
    const ctx = canvas.getContext('2d');
    const file = fileInput.files[0];
  
    // Function to draw nodes and paths
    function drawNodesAndPaths() {
        // Clear the canvas and draw the SVG as background
        ctx.fillStyle = "black";
        ctx.lineWidth = 2;
  
        // Draw lines between nodes
        ctx.beginPath();
        ctx.moveTo(nodes[0].x, nodes[0].y);
        for (let i = 1; i < nodes.length; i++) {
            ctx.lineTo(nodes[i].x, nodes[i].y);
        }
        ctx.stroke();
  
        // Draw each node
        nodes.forEach(node => {
            ctx.beginPath();
            ctx.arc(node.x, node.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = "black";
            ctx.fill();
  
            // Draw node ID
            ctx.fillStyle = "red";
            ctx.font = "14px Arial";
            ctx.fillText(`ID: ${node.id}`, node.x + 8, node.y - 8);
        });
    }
  
    // Check if a file is selected and if it is an SVG
    if (file && file.type === 'image/svg+xml') {
        const reader = new FileReader();
        reader.onload = (event) => {
            const svgData = event.target.result;
            const svgUrl = URL.createObjectURL(new Blob([svgData], { type: 'image/svg+xml' }));
  
            // Create a new Image and set the SVG as its source
            const img = new Image();
            img.onload = () => {
                console.log('SVG loaded successfully');
                // Draw the SVG as background
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  
                // After the SVG is drawn, draw nodes and paths on top
                drawNodesAndPaths();
            };
            img.onerror = () => {
                console.error('Error loading SVG image');
            };
            img.src = svgUrl;
        };
        reader.onerror = () => {
            console.error('Error reading file');
        };
        reader.readAsText(file);
    } else {
        // If no SVG is selected or the file is not an SVG, just draw nodes and paths
        drawNodesAndPaths();
    }
  }