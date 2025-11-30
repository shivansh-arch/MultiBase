
import mongoose  from "mongoose";

const TenantSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        plan: {
            type: String,
            default: "free"
        },

        stripeCustomerId: {
            type: String,
            default: null
        }
    },
    { timestamps: true }
);

const Tenant = mongoose.model("Tenant", TenantSchema);

export default Tenant;