import React from 'react';
import PropTypes from 'prop-types';
import _get from 'lodash/get';
import Icon from '../../Icon/Icon';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';

import './RuleButtons.less';

class RuleButtons extends React.PureComponent {
    renderDeleteButton() {
        const {
            parent,
            onDelete,
        } = this.props;
        const parentPredicatesAmount = (() => {
            if (parent instanceof NQObject && parent.predicate) {
                // `parent.predicate` will be instance of `NQGroup`,
                // only if there are more then 2 predicates
                if (parent.predicate instanceof NQGroup) {
                    return _get(parent, 'predicate.predicates.length', 0);
                }
                // therefore if there is `predicate` and it's not `NQGroup`,
                // then amount will be equal to 1.
                return 1;
            }
            return _get(parent, 'predicates.length', 0);
        })();

        // User not allowed to remove last predicate in the root.
        if (parentPredicatesAmount > 1) {
            return (
                <button
                    className='rule-buttons__btn'
                    onClick={onDelete}
                    type='button'
                >
                    <Icon name='trash-o' />
                </button>
            );
        }
        return null;
    }

    renderButtons() {
        const {
            disabled,
            onAddRule,
            onAddGroup,
        } = this.props;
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
                    {this.renderDeleteButton()}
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
    parent: PropTypes.oneOfType([
        PropTypes.instanceOf(NQGroup),
        PropTypes.instanceOf(NQObject),
    ]),
};

RuleButtons.defaultProps = {
    disabled: false,
    onAddRule: undefined,
    onAddGroup: undefined,
    onDelete: undefined,
    parent: null,
};

export default RuleButtons;
