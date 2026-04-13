import React from 'react'

const PartSelector = ({ options, value, setValue }) => {
    return (

        <select
            onChange={(e) =>
                setValue(options.find((t) => t?.id === e.currentTarget.value) || null)
            }
            style={{ marginRight: 16 }}
            value={value?.id}
        >
            {options.map((option, i) => (
                <option key={i} value={option?.id}>
                    {option?.variant || option?.id || "(unchanged)"}
                </option>
            ))}
        </select>
    );
}

export default PartSelector
