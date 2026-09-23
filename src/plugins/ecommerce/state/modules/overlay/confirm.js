import { overlay } from "./index.js";

export function confirm(options = {}) {
    
    return new Promise(resolve => {
        
        overlay.open({
            
            type: "confirm",
            
            title: options.title || "Confirm",
            message: options.message || "",
            
            onConfirm() {
                resolve(true);
                overlay.close();
            },
            
            onCancel() {
                resolve(false);
                overlay.close();
            }
            
        });
        
    });
}