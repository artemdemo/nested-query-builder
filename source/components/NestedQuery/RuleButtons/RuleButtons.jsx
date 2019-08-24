import React from 'react';
import PropTypes from 'prop-types';
import Icon from '../../Icon/Icon';

import './RuleButtons.less';

class RuleButtons extends React.PureComponent {
    renderButtons() {
        const { disabled } = this.props;
        if (!disabled) {
            return (
                <React.Fragment>
                    <button
                        className='rule-buttons__btn'
                        type='button'
                    >
                        <Icon name='plus-square-o' />
                    </button>
                    <button
                        className='rule-buttons__btn'
                        type='button'
                    >
                        <Icon name='object-group' />
                    </button>
                    <button
                        className='rule-buttons__btn'
                        type='button'
                    >
                        <Icon name='trash-o' />
                    </button>
                </React.Fragment>
            );
        }
        return null;
    }

    render() {
        return (
            <div className='rule-buttons-container'>
                {this.props.children}
                <div className='rule-buttons'>
                    {this.renderButtons()}
                </div>
            </div>
        );
    }
}

RuleButtons.propTypes = {
    disabled: PropTypes.bool,
};

RuleButtons.defaltProps = {
    disabled: false,
};

export default RuleButtons;
