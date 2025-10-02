export const hideFields = (schema,fields) => {
    const transform = (_,ret) => {
        fields.forEach(f => (delete ret[f]));
        return ret;
    }
    schema.set("toJSON",{ virtuals:true, transform });

    schema.set("toObject",{ virtuals:true, transform });
}