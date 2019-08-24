import React from 'react';
import PropTypes from 'prop-types';
import Icon from '../../Icon/Icon';

import './RuleButtons.less';

class RuleButtons extends React.PureComponent {
    renderButtons() {
        const { disabled, onAddRule, onAddGroup, onDelete, level } = this.props;
        if (!disabled) {
            return (
                <React.Fragment>
                    <button
                        className='rule-buttons__btn'
                        onClick={onAddRule}
                        type='button'
                    >
                        <Icon name='plus-square-o' />
                    </button>
                    <button
                        className='rule-buttons__btn'
                        onClick={onAddGroup}
                        type='button'
                    >
                        <Icon name='object-group' />
                    </button>
                    <button
                        className='rule-buttons__btn'
                        onClick={onDelete}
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
    onAddRule: PropTypes.func,
    onAddGroup: PropTypes.func,
    onDelete: PropTypes.func,
    level: PropTypes.number,
};

RuleButtons.defaultProps = {
    disabled: false,
    onAddRule: undefined,
    onAddGroup: undefined,
    onDelete: undefined,
    level: 0,
};

export default RuleButtons;
