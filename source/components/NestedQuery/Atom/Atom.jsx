import React from 'react';
import PropTypes from 'prop-types';
import Select from '../../Select/Select';
import Input from '../../Input/Input';

import './Atom.less';

class Atom extends React.PureComponent {
    render() {
        return (
            <div className='predicate-atom'>
                <Select
                    list={[
                        {name: 'Equal', value: 'eq'},
                        {name: 'Not Equal', value: 'neq'},
                    ]}
                />
                <Input />
            </div>
        );
    }
}

Atom.propTypes = {
    data: PropTypes.shape({}).isRequired,
};

export default Atom;
